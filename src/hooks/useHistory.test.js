import { describe, expect, it } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { LIMITS, STORAGE_KEYS } from '../utils/constants';
import { useHistory } from './useHistory';

const entry = (id, extra = {}) => ({
  id,
  label: 'spam',
  confidence: 0.9,
  probabilities: { spam: 0.9, ham: 0.1 },
  model: 'svm',
  topTokens: [],
  latencyMs: 500,
  createdAt: new Date().toISOString(),
  message: `message ${id}`,
  ...extra,
});

const stored = () => JSON.parse(window.localStorage.getItem(STORAGE_KEYS.HISTORY));

describe('useHistory', () => {
  it('starts empty', () => {
    const { result } = renderHook(() => useHistory());
    expect(result.current.history).toEqual([]);
  });

  it('adds entries newest first and persists them', () => {
    const { result } = renderHook(() => useHistory());
    act(() => result.current.addEntry(entry('a')));
    act(() => result.current.addEntry(entry('b')));
    expect(result.current.history.map((e) => e.id)).toEqual(['b', 'a']);
    expect(stored().map((e) => e.id)).toEqual(['b', 'a']);
    expect(result.current.isSaved('a')).toBe(true);
  });

  it('does not duplicate an entry with the same id', () => {
    const { result } = renderHook(() => useHistory());
    act(() => result.current.addEntry(entry('a')));
    act(() => result.current.addEntry(entry('a', { label: 'ham' })));
    expect(result.current.history).toHaveLength(1);
    expect(result.current.history[0].label).toBe('ham');
  });

  it('deletes a single entry', () => {
    const { result } = renderHook(() => useHistory());
    act(() => {
      result.current.addEntry(entry('a'));
      result.current.addEntry(entry('b'));
    });
    act(() => result.current.removeEntry('a'));
    expect(result.current.history.map((e) => e.id)).toEqual(['b']);
    expect(result.current.isSaved('a')).toBe(false);
  });

  it('clears all entries', () => {
    const { result } = renderHook(() => useHistory());
    act(() => {
      result.current.addEntry(entry('a'));
      result.current.addEntry(entry('b'));
    });
    act(() => result.current.clearHistory());
    expect(result.current.history).toEqual([]);
    expect(window.localStorage.getItem(STORAGE_KEYS.HISTORY)).toBeNull();
  });

  it(`caps history at ${LIMITS.HISTORY_MAX} entries`, () => {
    const { result } = renderHook(() => useHistory());
    act(() => {
      for (let i = 0; i < LIMITS.HISTORY_MAX + 5; i += 1) result.current.addEntry(entry(`id-${i}`));
    });
    expect(result.current.history).toHaveLength(LIMITS.HISTORY_MAX);
    expect(result.current.history[0].id).toBe(`id-${LIMITS.HISTORY_MAX + 4}`);
  });

  it('keeps separate hook instances in sync', () => {
    const a = renderHook(() => useHistory());
    const b = renderHook(() => useHistory());
    act(() => a.result.current.addEntry(entry('shared')));
    expect(b.result.current.history.map((e) => e.id)).toEqual(['shared']);
  });
});
