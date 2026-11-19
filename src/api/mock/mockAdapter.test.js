import { describe, expect, it } from 'vitest';
import { ApiError, axiosClient } from '../axiosClient';
import { getHealth, getModelMetrics, predictBatch, predictMessage } from '../spamApi';

// VITE_USE_MOCK is unset in tests, so the client uses the mock adapter.
describe('mock API layer', () => {
  it('is wired through the axios client', () => {
    expect(typeof axiosClient.defaults.adapter).toBe('function');
  });

  it('serves /health', async () => {
    await expect(getHealth()).resolves.toEqual({
      status: 'ok',
      modelLoaded: true,
      version: '1.0.0',
    });
  });

  it('serves /predict with latency filled in', async () => {
    const r = await predictMessage({ message: 'Claim your free prize now', model: 'lr' });
    expect(r.label).toBe('spam');
    expect(r.model).toBe('lr');
    expect(r.latencyMs).toBeGreaterThanOrEqual(400);
  });

  it('serves /predict/batch with a consistent summary', async () => {
    const data = await predictBatch({
      messages: ['Win cash now!!', 'See you at dinner'],
      model: 'svm',
    });
    expect(data.results).toHaveLength(2);
    expect(data.summary).toEqual({ total: 2, spam: 1, ham: 1 });
  });

  it('serves metrics with F1 computed from precision and recall', async () => {
    const { models, bestModelId } = await getModelMetrics();
    expect(bestModelId).toBe('svm');
    for (const m of models) {
      expect(m.f1).toBeCloseTo((2 * m.precision * m.recall) / (m.precision + m.recall), 3);
      expect(m.confusionMatrix.flat().reduce((a, b) => a + b, 0)).toBe(1034);
    }
  });

  it('normalizes errors into ApiError with a readable message', async () => {
    const err = await predictMessage({ message: 'x', model: 'svm' }).catch((e) => e);
    expect(err).toBeInstanceOf(ApiError);
    expect(err.code).toBe('VALIDATION_ERROR');
    expect(err.status).toBe(400);
    expect(err.message).toMatch(/between 3 and 5000/);
  });
});
