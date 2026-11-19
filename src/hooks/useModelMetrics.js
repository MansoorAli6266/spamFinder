import { useQuery } from '@tanstack/react-query';
import { getModelMetrics } from '../api/spamApi';

export const MODEL_METRICS_KEY = ['models', 'metrics'];

export const useModelMetrics = () =>
  useQuery({ queryKey: MODEL_METRICS_KEY, queryFn: getModelMetrics, staleTime: Infinity });
