import { getModelName, LABELS } from './constants';

const numberFormatter = new Intl.NumberFormat('en-US');

/** 0.9734 → "97.3%". Accepts a 0–1 ratio. */
export const formatPercent = (ratio, digits = 1) => {
  if (typeof ratio !== 'number' || Number.isNaN(ratio)) return '—';
  return `${(ratio * 100).toFixed(digits)}%`;
};

/** 5169 → "5,169" */
export const formatNumber = (value) =>
  typeof value === 'number' && !Number.isNaN(value) ? numberFormatter.format(value) : '—';

/** 612 → "612 ms", 1830 → "1.83 s" */
export const formatLatency = (ms) => {
  if (typeof ms !== 'number' || Number.isNaN(ms)) return '—';
  return ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(2)} s`;
};

/** ISO string → "19 Nov 2026, 14:05" */
export const formatDateTime = (value) => {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const truncate = (text = '', max = 80) =>
  text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;

/** Plain-text summary used by "Copy result". */
export const formatResultSummary = (result, message) =>
  [
    `Result: ${LABELS[result.label]?.badge ?? result.label} (${formatPercent(result.confidence)} confidence)`,
    `Spam probability: ${formatPercent(result.probabilities?.spam)} · Not spam: ${formatPercent(result.probabilities?.ham)}`,
    `Model: ${getModelName(result.model)} · ${formatLatency(result.latencyMs)} · ${formatDateTime(result.createdAt)}`,
    result.topTokens?.length
      ? `Key words: ${result.topTokens.map((t) => t.token).join(', ')}`
      : null,
    message ? `Message: ${message}` : null,
    '— Spam Email Detector (a helper, not perfect)',
  ]
    .filter(Boolean)
    .join('\n');

/** Inbox-style date: time if today, otherwise "19 Nov". */
export const formatShortDate = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  const sameDay = date.toDateString() === new Date().toDateString();
  return sameDay
    ? date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};

/** "Ali Hamza" → "AH" */
export const getInitials = (name = '') =>
  name
    .split(/[\s._-]+/)
    .filter(Boolean)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/** "demo.student@example.com" → "Demo Student" */
export const nameFromEmail = (email = '') =>
  email
    .split('@')[0]
    .split(/[._-]+/)
    .filter(Boolean)
    .map((p) => p[0].toUpperCase() + p.slice(1))
    .join(' ') || email;

export const pluralize = (count, singular, plural = `${singular}s`) =>
  `${formatNumber(count)} ${count === 1 ? singular : plural}`;
