import { useQuery } from '@tanstack/react-query';
import { getDatasetStats } from '../api/spamApi';

export const DATASET_STATS_KEY = ['dataset', 'stats'];

export const useDatasetStats = () =>
  useQuery({ queryKey: DATASET_STATS_KEY, queryFn: getDatasetStats, staleTime: Infinity });
