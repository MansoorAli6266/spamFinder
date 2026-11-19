import { useQuery } from '@tanstack/react-query';
import { getHealth } from '../api/spamApi';
import { TIMINGS } from '../utils/constants';

export const HEALTH_KEY = ['health'];

/** Polls the API every 30 s. status: 'checking' | 'online' | 'degraded' | 'offline'. */
export const useHealth = () => {
  const query = useQuery({
    queryKey: HEALTH_KEY,
    queryFn: getHealth,
    refetchInterval: TIMINGS.HEALTH_POLL_MS,
    retry: false,
  });

  let status = 'checking';
  if (query.isError) status = 'offline';
  else if (query.data) {
    status = query.data.status === 'ok' && query.data.modelLoaded ? 'online' : 'degraded';
  }

  return { ...query, status };
};
