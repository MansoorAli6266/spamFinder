import { useMutation } from '@tanstack/react-query';
import { predictBatch } from '../api/spamApi';

/**
 * Batch prediction. `data.rows` joins each result with its original message so
 * components never have to line results up with inputs themselves.
 */
export const useBatchPrediction = () =>
  useMutation({
    mutationKey: ['predict', 'batch'],
    mutationFn: async (variables) => {
      const data = await predictBatch(variables);
      const rows = data.results.map((result, index) => ({
        ...result,
        index: index + 1,
        message: variables.messages[index] ?? '',
      }));
      return { ...data, rows };
    },
  });
