import { useCallback, useMemo } from 'react';
import { LIMITS, STORAGE_KEYS } from '../utils/constants';
import { useLocalStorage } from './useLocalStorage';

const EMPTY = [];

/**
 * CRUD over prediction history stored in localStorage.
 * Entries are prediction results plus the original `message`, newest first, capped at 200.
 */
export const useHistory = () => {
  const [stored, setStored, removeStored] = useLocalStorage(STORAGE_KEYS.HISTORY, EMPTY);
  const history = Array.isArray(stored) ? stored : EMPTY;

  const addEntry = useCallback(
    (entry) => {
      if (!entry?.id) return;
      setStored((prev) => {
        const list = Array.isArray(prev) ? prev : [];
        return [entry, ...list.filter((e) => e.id !== entry.id)].slice(0, LIMITS.HISTORY_MAX);
      });
    },
    [setStored],
  );

  const removeEntry = useCallback(
    (id) => setStored((prev) => (Array.isArray(prev) ? prev.filter((e) => e.id !== id) : [])),
    [setStored],
  );

  const clearHistory = useCallback(() => removeStored(), [removeStored]);

  const savedIds = useMemo(() => new Set(history.map((e) => e.id)), [history]);
  const isSaved = useCallback((id) => savedIds.has(id), [savedIds]);

  return { history, addEntry, removeEntry, clearHistory, isSaved };
};
