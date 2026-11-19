import { MODEL_IDS } from '../../utils/constants';

/*
 * A deterministic, keyword-based stand-in for the real TF-IDF + classifier pipeline.
 * Positive weights push towards spam, negative weights towards ham.
 */
const SPAM_WEIGHTS = {
  free: 1.6,
  prize: 2.0,
  claim: 1.9,
  win: 1.5,
  winner: 1.9,
  won: 1.4,
  cash: 1.6,
  urgent: 1.7,
  call: 0.9,
  txt: 1.5,
  text: 0.6,
  reply: 0.9,
  mobile: 1.0,
  award: 1.6,
  awarded: 1.7,
  guaranteed: 1.6,
  congratulations: 1.4,
  selected: 1.0,
  offer: 1.0,
  bonus: 1.2,
  voucher: 1.6,
  gift: 1.0,
  entry: 1.1,
  ringtone: 1.4,
  subscribe: 1.0,
  unsubscribe: 1.1,
  stop: 0.7,
  click: 1.2,
  verify: 1.3,
  suspended: 1.4,
  password: 1.1,
  account: 0.7,
  bank: 0.8,
  loan: 1.1,
  credit: 0.8,
  limited: 1.0,
  exclusive: 1.0,
  now: 0.5,
  apply: 0.6,
  rate: 0.5,
  msg: 0.6,
  service: 0.5,
  customer: 0.6,
  chat: 0.8,
  dating: 1.3,
  sexy: 1.5,
  xxx: 1.8,
  nokia: 1.1,
  camera: 0.6,
  tone: 0.6,
  pobox: 1.5,
};

const HAM_WEIGHTS = {
  meeting: -1.0,
  lunch: -1.1,
  dinner: -1.0,
  home: -0.8,
  love: -0.7,
  tomorrow: -0.8,
  tonight: -0.6,
  sorry: -1.0,
  thanks: -0.8,
  thank: -0.7,
  ok: -0.9,
  okay: -0.9,
  lol: -1.1,
  haha: -1.1,
  mum: -0.9,
  mom: -0.9,
  dad: -0.8,
  class: -0.8,
  later: -0.8,
  see: -0.4,
  going: -0.6,
  come: -0.5,
  im: -0.8,
  dont: -0.5,
  hey: -0.6,
  bro: -0.8,
  friend: -0.5,
  project: -0.7,
  notes: -0.6,
  exam: -0.9,
  work: -0.5,
  know: -0.4,
  let: -0.3,
  discuss: -0.6,
  review: -0.4,
  running: -0.4,
  late: -0.5,
};

const KEYWORD_WEIGHTS = { ...SPAM_WEIGHTS, ...HAM_WEIGHTS };

const SIGNALS = [
  {
    id: 'url',
    weight: 1.6,
    test: (raw) => /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|biz|info|ly)\b)/i.test(raw),
  },
  { id: 'phone', weight: 1.3, test: (raw) => /(\+?\d[\d\s-]{8,}\d|\b\d{5,}\b)/.test(raw) },
  {
    id: 'caps',
    weight: 1.0,
    test: (raw) => (raw.match(/\b[A-Z]{3,}\b/g) ?? []).filter((w) => w !== 'T&C').length >= 2,
  },
  { id: 'currency', weight: 1.2, test: (raw) => /[£$€]|\b\d+p\b/i.test(raw) },
  { id: 'exclaim', weight: 0, test: (raw) => (raw.match(/!/g) ?? []).length >= 2 },
];

const exclaimBoost = (raw) => Math.min((raw.match(/!/g) ?? []).length, 5) * 0.35;

// Per-model calibration so each model gives slightly different confidences.
const MODEL_PARAMS = {
  [MODEL_IDS.SVM]: { scale: 1.0, offset: 0 },
  [MODEL_IDS.NB]: { scale: 1.2, offset: -0.15 },
  [MODEL_IDS.LR]: { scale: 0.85, offset: 0.2 },
};

const BIAS = -1.8; // prior: most messages are ham
const SLOPE = 0.55;
const FLOOR = 0.008; // keeps probabilities strictly inside (0, 1)

const sigmoid = (x) => 1 / (1 + Math.exp(-x));
const round4 = (n) => Math.round(n * 10000) / 10000;

/** FNV-1a — deterministic jitter so the same input always gives the same output. */
const hash = (str) => {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
};

export const normalizeText = (text = '') =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const tokenize = (text) => normalizeText(text).split(' ').filter(Boolean);

const createId = () =>
  globalThis.crypto?.randomUUID?.() ??
  `pred_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;

/**
 * @param {string} message
 * @param {'svm'|'nb'|'lr'} model
 * @returns prediction in the /predict response shape (latencyMs is filled by the adapter)
 */
export const predict = (message, model = MODEL_IDS.SVM) => {
  const params = MODEL_PARAMS[model] ?? MODEL_PARAMS[MODEL_IDS.SVM];
  const uniqueTokens = [...new Set(tokenize(message))];

  const matched = uniqueTokens
    .filter((token) => token in KEYWORD_WEIGHTS)
    .map((token) => ({ token, weight: KEYWORD_WEIGHTS[token] }));

  const keywordScore = matched.reduce((sum, { weight }) => sum + weight, 0);
  const signalScore =
    SIGNALS.reduce((sum, s) => sum + (s.test(message) ? s.weight : 0), 0) + exclaimBoost(message);

  const jitter = ((hash(`${model}:${message}`) % 1000) / 1000 - 0.5) * 0.4;
  const z = (keywordScore + signalScore + BIAS) * params.scale + params.offset + jitter;
  const spam = round4(FLOOR + (1 - 2 * FLOOR) * sigmoid(z * SLOPE));
  const ham = round4(1 - spam);
  const label = spam >= 0.5 ? 'spam' : 'ham';

  const topTokens = matched
    .map(({ token, weight }) => ({ token, weight: round4(weight * params.scale) }))
    .sort((a, b) => Math.abs(b.weight) - Math.abs(a.weight))
    .slice(0, 8);

  return {
    id: createId(),
    label,
    confidence: label === 'spam' ? spam : ham,
    probabilities: { spam, ham },
    model,
    topTokens,
    latencyMs: 0,
    createdAt: new Date().toISOString(),
  };
};
