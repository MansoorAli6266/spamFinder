import axios from 'axios';
import { TIMINGS } from '../utils/constants';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Mock is on unless explicitly disabled, so a fresh clone works without a backend.
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';

/** Error type every API call rejects with — UI code only ever reads `.message`. */
export class ApiError extends Error {
  constructor({ code = 'UNKNOWN_ERROR', message = 'Something went wrong.', status = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
}

export const normalizeError = (error) => {
  if (error instanceof ApiError) return error;

  if (axios.isCancel(error)) {
    return new ApiError({ code: 'CANCELED', message: 'The request was cancelled.' });
  }

  const response = error?.response;
  if (response) {
    const apiError = response.data?.error;
    return new ApiError({
      code: apiError?.code ?? `HTTP_${response.status}`,
      message: apiError?.message ?? `Request failed with status ${response.status}.`,
      status: response.status,
    });
  }

  if (error?.code === 'ECONNABORTED' || error?.code === 'ETIMEDOUT') {
    return new ApiError({ code: 'TIMEOUT', message: 'The request timed out. Please try again.' });
  }

  if (error?.request || error?.code === 'ERR_NETWORK') {
    return new ApiError({
      code: 'NETWORK_ERROR',
      message: 'Cannot reach the API server. Make sure the backend is running.',
    });
  }

  return new ApiError({ message: error?.message || 'Something went wrong.' });
};

// The mock adapter is loaded lazily so it is split out of the main bundle.
const mockAdapter = async (config) => {
  const { mockAdapter: adapter } = await import('./mock/mockAdapter');
  return adapter(config);
};

export const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: TIMINGS.REQUEST_TIMEOUT_MS,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  ...(USE_MOCK ? { adapter: mockAdapter } : {}),
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(normalizeError(error)),
);
