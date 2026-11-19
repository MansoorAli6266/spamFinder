import { AxiosError } from 'axios';
import { LIMITS, MODEL_IDS, TIMINGS } from '../../utils/constants';
import { ENDPOINTS } from '../endpoints';
import { DATASET_STATS, HEALTH, MODEL_METRICS } from './mockData';
import { predict } from './mockPredictor';

/** Include this phrase in a message to see the error state in mock mode. */
export const SIMULATE_ERROR_PHRASE = 'simulate-error';

const randomLatency = () =>
  Math.round(
    TIMINGS.MOCK_LATENCY_MIN_MS +
      Math.random() * (TIMINGS.MOCK_LATENCY_MAX_MS - TIMINGS.MOCK_LATENCY_MIN_MS),
  );

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class MockHttpError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const VALID_MODELS = Object.values(MODEL_IDS);

const assertModel = (model) => {
  if (!VALID_MODELS.includes(model)) {
    throw new MockHttpError(
      400,
      'INVALID_MODEL',
      `Model must be one of: ${VALID_MODELS.join(', ')}.`,
    );
  }
};

const assertMessage = (message) => {
  const text = typeof message === 'string' ? message.trim() : '';
  if (text.length < LIMITS.MESSAGE_MIN || text.length > LIMITS.MESSAGE_MAX) {
    throw new MockHttpError(
      400,
      'VALIDATION_ERROR',
      `Message must be between ${LIMITS.MESSAGE_MIN} and ${LIMITS.MESSAGE_MAX} characters.`,
    );
  }
  if (text.toLowerCase().includes(SIMULATE_ERROR_PHRASE)) {
    throw new MockHttpError(
      503,
      'MODEL_UNAVAILABLE',
      'The model is temporarily unavailable (simulated error).',
    );
  }
  return text;
};

const handlers = {
  [`GET ${ENDPOINTS.HEALTH}`]: () => HEALTH,
  [`GET ${ENDPOINTS.MODEL_METRICS}`]: () => MODEL_METRICS,
  [`GET ${ENDPOINTS.DATASET_STATS}`]: () => DATASET_STATS,

  [`POST ${ENDPOINTS.PREDICT}`]: ({ message, model } = {}, latencyMs) => {
    assertModel(model);
    return { ...predict(assertMessage(message), model), latencyMs };
  },

  [`POST ${ENDPOINTS.PREDICT_BATCH}`]: ({ messages, model } = {}, latencyMs) => {
    assertModel(model);
    if (!Array.isArray(messages) || messages.length === 0) {
      throw new MockHttpError(400, 'VALIDATION_ERROR', 'messages must be a non-empty array.');
    }
    if (messages.length > LIMITS.BATCH_MAX_LINES) {
      throw new MockHttpError(
        400,
        'VALIDATION_ERROR',
        `You can send at most ${LIMITS.BATCH_MAX_LINES} messages per batch.`,
      );
    }
    const perItem = Math.max(1, Math.round(latencyMs / messages.length));
    const results = messages.map((m) => ({
      ...predict(assertMessage(m), model),
      latencyMs: perItem,
    }));
    const spam = results.filter((r) => r.label === 'spam').length;
    return { results, summary: { total: results.length, spam, ham: results.length - spam } };
  },
};

const parseBody = (data) => {
  if (!data) return {};
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  return data;
};

const toResponse = (config, status, data) => ({
  data,
  status,
  statusText: status < 400 ? 'OK' : 'Error',
  headers: { 'content-type': 'application/json' },
  config,
  request: {},
});

/** Axios adapter: resolves requests in-browser, following the documented API contract. */
export const mockAdapter = async (config) => {
  const latencyMs = randomLatency();
  await wait(latencyMs);

  const method = (config.method ?? 'get').toUpperCase();
  const path = (config.url ?? '').split('?')[0];
  const handler = handlers[`${method} ${path}`];

  try {
    if (!handler) throw new MockHttpError(404, 'NOT_FOUND', `No mock route for ${method} ${path}.`);
    return toResponse(config, 200, handler(parseBody(config.data), latencyMs));
  } catch (err) {
    const status = err instanceof MockHttpError ? err.status : 500;
    const code = err instanceof MockHttpError ? err.code : 'INTERNAL_ERROR';
    const response = toResponse(config, status, { error: { code, message: err.message } });
    throw new AxiosError(err.message, AxiosError.ERR_BAD_RESPONSE, config, {}, response);
  }
};
