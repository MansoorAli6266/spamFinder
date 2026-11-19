import { useCallback, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { emailToText } from '../api/mock/mockInbox';
import { predictBatch } from '../api/spamApi';
import { LIMITS } from '../utils/constants';

const chunk = (list, size) =>
  Array.from({ length: Math.ceil(list.length / size) }, (_, i) =>
    list.slice(i * size, i * size + size),
  );

const IDLE = { done: 0, total: 0 };

/**
 * Classifies a list of emails through the normal /predict/batch API, in chunks, reporting progress.
 * With VITE_USE_MOCK=false this uses the real trained model.
 */
export const useInboxScan = () => {
  const [progress, setProgress] = useState(IDLE);

  const mutation = useMutation({
    mutationKey: ['inbox', 'scan'],
    mutationFn: async ({ emails, model }) => {
      setProgress({ done: 0, total: emails.length });
      const rows = [];
      for (const group of chunk(emails, LIMITS.INBOX_CHUNK_SIZE)) {
        const { results } = await predictBatch({ messages: group.map(emailToText), model });
        results.forEach((result, i) => rows.push({ ...result, email: group[i] }));
        setProgress({ done: rows.length, total: emails.length });
      }
      const spam = rows.filter((r) => r.label === 'spam').length;
      const agreed = rows.filter((r) => r.label === r.email.expected).length;
      return {
        rows,
        model,
        summary: { total: rows.length, spam, ham: rows.length - spam },
        agreed,
      };
    },
  });

  const { reset: resetMutation } = mutation;
  const reset = useCallback(() => {
    resetMutation();
    setProgress(IDLE);
  }, [resetMutation]);

  return { ...mutation, reset, progress };
};
