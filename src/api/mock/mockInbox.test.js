import { describe, expect, it } from 'vitest';
import { LIMITS, MODEL_IDS } from '../../utils/constants';
import { DEMO_EMAILS, emailToText } from './mockInbox';
import { predict } from './mockPredictor';

describe('demo inbox data', () => {
  it(`has ${LIMITS.INBOX_SIZE} emails with unique ids, newest first`, () => {
    expect(DEMO_EMAILS).toHaveLength(LIMITS.INBOX_SIZE);
    expect(new Set(DEMO_EMAILS.map((e) => e.id)).size).toBe(LIMITS.INBOX_SIZE);
    const times = DEMO_EMAILS.map((e) => Date.parse(e.receivedAt));
    expect([...times].sort((a, b) => b - a)).toEqual(times);
  });

  it('mixes spam and normal emails, using only example domains', () => {
    const spam = DEMO_EMAILS.filter((e) => e.expected === 'spam').length;
    expect(spam).toBe(28);
    for (const e of DEMO_EMAILS) expect(e.from.email).toMatch(/@[\w.-]*example(\.com)?$/);
  });

  it.each(Object.values(MODEL_IDS))('mock model %s mostly agrees with the demo labels', (model) => {
    const agreed = DEMO_EMAILS.filter(
      (e) => predict(emailToText(e), model).label === e.expected,
    ).length;
    expect(agreed).toBeGreaterThanOrEqual(90);
  });
});
