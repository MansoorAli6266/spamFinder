import { useCallback, useRef, useSyncExternalStore } from 'react';

const LOCAL_EVENT = 'sed:local-storage';
const cache = new Map(); // key -> { raw, value } keeps snapshots referentially stable

const readRaw = (key) => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

const readValue = (key, fallback) => {
  const raw = readRaw(key);
  const cached = cache.get(key);
  if (cached && cached.raw === raw) return cached.value;

  let value = fallback;
  if (raw !== null) {
    try {
      value = JSON.parse(raw);
    } catch {
      value = fallback;
    }
  }
  cache.set(key, { raw, value });
  return value;
};

const subscribe = (callback) => {
  window.addEventListener('storage', callback);
  window.addEventListener(LOCAL_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LOCAL_EVENT, callback);
  };
};

/**
 * JSON-serialised localStorage state, shared live across every component using the same key
 * (and across tabs via the `storage` event).
 */
export const useLocalStorage = (key, initialValue) => {
  const initialRef = useRef(initialValue);

  const getSnapshot = useCallback(() => readValue(key, initialRef.current), [key]);
  const value = useSyncExternalStore(subscribe, getSnapshot, () => initialRef.current);

  const setValue = useCallback(
    (updater) => {
      const prev = readValue(key, initialRef.current);
      const next = typeof updater === 'function' ? updater(prev) : updater;
      const raw = JSON.stringify(next);
      try {
        window.localStorage.setItem(key, raw);
      } catch {
        // Storage full or blocked (private mode) — keep the in-memory value for this session.
      }
      cache.set(key, { raw: readRaw(key) ?? raw, value: next });
      window.dispatchEvent(new CustomEvent(LOCAL_EVENT, { detail: { key } }));
    },
    [key],
  );

  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
    cache.delete(key);
    window.dispatchEvent(new CustomEvent(LOCAL_EVENT, { detail: { key } }));
  }, [key]);

  return [value, setValue, removeValue];
};
