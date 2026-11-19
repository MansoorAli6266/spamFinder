import { axiosClient } from './axiosClient';
import { ENDPOINTS } from './endpoints';

export const getHealth = async () => (await axiosClient.get(ENDPOINTS.HEALTH)).data;

export const predictMessage = async ({ message, model }) =>
  (await axiosClient.post(ENDPOINTS.PREDICT, { message, model })).data;

export const predictBatch = async ({ messages, model }) =>
  (await axiosClient.post(ENDPOINTS.PREDICT_BATCH, { messages, model })).data;

export const getModelMetrics = async () => (await axiosClient.get(ENDPOINTS.MODEL_METRICS)).data;

export const getDatasetStats = async () => (await axiosClient.get(ENDPOINTS.DATASET_STATS)).data;
