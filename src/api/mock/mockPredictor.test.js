import { describe, expect, it } from 'vitest';
import { MODEL_IDS } from '../../utils/constants';
import { normalizeText, predict } from './mockPredictor';

const SPAM =
  'WINNER!! You have won a £1000 cash prize. Call 09061701461 now to claim your FREE reward. Txt WIN to 80086';
const HAM = 'Hey, are we still meeting for lunch tomorrow? Let me know what time works for you.';

describe('mockPredictor', () => {
  it('labels obvious spam as spam', () => {
    const result = predict(SPAM, MODEL_IDS.SVM);
    expect(result.label).toBe('spam');
    expect(result.confidence).toBeGreaterThan(0.9);
    expect(result.topTokens.map((t) => t.token)).toEqual(
      expect.arrayContaining(['prize', 'claim']),
    );
  });

  it('labels an obvious normal message as ham', () => {
    const result = predict(HAM, MODEL_IDS.SVM);
    expect(result.label).toBe('ham');
    expect(result.confidence).toBeGreaterThan(0.8);
  });

  it.each(Object.values(MODEL_IDS))('agrees on the obvious cases for model %s', (model) => {
    expect(predict(SPAM, model).label).toBe('spam');
    expect(predict(HAM, model).label).toBe('ham');
  });

  it('follows the API contract shape and never returns exactly 0 or 1', () => {
    for (const text of [SPAM, HAM, 'ok']) {
      const r = predict(text, MODEL_IDS.NB);
      expect(r).toMatchObject({
        id: expect.any(String),
        model: 'nb',
        createdAt: expect.any(String),
      });
      expect(r.probabilities.spam).toBeGreaterThan(0);
      expect(r.probabilities.spam).toBeLessThan(1);
      expect(r.probabilities.spam + r.probabilities.ham).toBeCloseTo(1, 4);
      expect(r.confidence).toBe(Math.max(r.probabilities.spam, r.probabilities.ham));
    }
  });

  it('gives each model a slightly different confidence', () => {
    const values = Object.values(MODEL_IDS).map((m) => predict(SPAM, m).probabilities.spam);
    expect(new Set(values).size).toBe(values.length);
  });

  it('lowercases and strips punctuation', () => {
    expect(normalizeText('FREE!!! Prize, now.')).toBe('free prize now');
  });
});
