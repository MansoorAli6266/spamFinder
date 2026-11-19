import * as Yup from 'yup';
import { LIMITS, MODEL_IDS } from './constants';
import { formatNumber } from './formatters';

const modelField = Yup.string()
  .oneOf(Object.values(MODEL_IDS), 'Please choose a model.')
  .required('Please choose a model.');

export const VALIDATION_MESSAGES = Object.freeze({
  required: 'Please enter a message to analyze.',
  tooShort: `Message must be at least ${LIMITS.MESSAGE_MIN} characters.`,
  tooLong: `Message must be at most ${formatNumber(LIMITS.MESSAGE_MAX)} characters.`,
  batchRequired: 'Please enter at least one message (one per line).',
  batchTooMany: `You can check up to ${LIMITS.BATCH_MAX_LINES} messages at once.`,
  batchLineTooLong: `Each line must be at most ${formatNumber(LIMITS.MESSAGE_MAX)} characters.`,
});

export const demoSignInSchema = Yup.object({
  email: Yup.string()
    .trim()
    .required('Please enter an email address.')
    .email('Please enter a valid email address.'),
});

export const messageSchema = Yup.object({
  message: Yup.string()
    .trim()
    .required(VALIDATION_MESSAGES.required)
    .min(LIMITS.MESSAGE_MIN, VALIDATION_MESSAGES.tooShort)
    .max(LIMITS.MESSAGE_MAX, VALIDATION_MESSAGES.tooLong),
  model: modelField,
});

/** Splits a textarea into non-empty, trimmed lines. */
export const parseBatchLines = (text = '') =>
  text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

export const batchSchema = Yup.object({
  messages: Yup.string()
    .test('has-lines', VALIDATION_MESSAGES.batchRequired, (v) => parseBatchLines(v).length > 0)
    .test(
      'max-lines',
      VALIDATION_MESSAGES.batchTooMany,
      (v) => parseBatchLines(v).length <= LIMITS.BATCH_MAX_LINES,
    )
    .test('line-length', VALIDATION_MESSAGES.batchLineTooLong, (v) =>
      parseBatchLines(v).every((line) => line.length <= LIMITS.MESSAGE_MAX),
    ),
  model: modelField,
});

/**
 * Soft check: true when most letters are outside the Latin alphabet
 * (e.g. Urdu, Arabic, Hindi, Chinese). Used for a warning, never a hard error.
 */
export const isLikelyNonEnglish = (text = '') => {
  const letters = text.match(/\p{L}/gu);
  if (!letters || letters.length < LIMITS.MESSAGE_MIN) return false;
  const latin = letters.filter((ch) => /\p{Script=Latin}/u.test(ch)).length;
  return (letters.length - latin) / letters.length > LIMITS.NON_ENGLISH_RATIO;
};
