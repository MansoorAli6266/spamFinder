import { MODEL_IDS } from '../../utils/constants';

const round4 = (n) => Math.round(n * 10000) / 10000;
const f1 = (precision, recall) => round4((2 * precision * recall) / (precision + recall));

const TEST_SIZE = 1034;

/*
 * Headline metrics are the project's early results. Confusion matrices assume 131 spam / 903 ham
 * in the 1,034-message test set (same 12.6% spam ratio as the full dataset). SVM matches exactly;
 * NB and LR match to within ±0.1 percentage points because the reported figures are rounded.
 */
const buildModel = ({ id, name, accuracy, precision, recall, confusionMatrix }) => ({
  id,
  name,
  accuracy,
  precision,
  recall,
  f1: f1(precision, recall),
  confusionMatrix,
});

export const MODEL_METRICS = Object.freeze({
  models: [
    buildModel({
      id: MODEL_IDS.SVM,
      name: 'Linear SVM',
      accuracy: 0.987,
      precision: 0.976,
      recall: 0.924,
      confusionMatrix: [
        [900, 3],
        [10, 121],
      ],
    }),
    buildModel({
      id: MODEL_IDS.NB,
      name: 'Naive Bayes',
      accuracy: 0.987,
      precision: 0.976,
      recall: 0.916,
      confusionMatrix: [
        [900, 3],
        [11, 120],
      ],
    }),
    buildModel({
      id: MODEL_IDS.LR,
      name: 'Logistic Regression',
      accuracy: 0.984,
      precision: 0.983,
      recall: 0.886,
      confusionMatrix: [
        [901, 2],
        [15, 116],
      ],
    }),
  ],
  bestModelId: MODEL_IDS.SVM,
  evaluatedOn: {
    testSize: TEST_SIZE,
    note: 'Results from one split of SMS data; will be re-checked with cross-validation and email data.',
  },
});

export const DATASET_STATS = Object.freeze({
  name: 'SMS Spam Collection',
  total: 5169,
  spam: 653,
  ham: 4516,
  trainSize: 4135,
  testSize: TEST_SIZE,
  topSpamWords: [
    { word: 'call', count: 321 },
    { word: 'free', count: 191 },
    { word: 'txt', count: 141 },
    { word: 'mobile', count: 114 },
    { word: 'claim', count: 108 },
    { word: 'reply', count: 101 },
    { word: 'prize', count: 82 },
    { word: 'cash', count: 62 },
    { word: 'win', count: 58 },
    { word: 'urgent', count: 56 },
    { word: 'stop', count: 54 },
    { word: 'text', count: 52 },
  ],
  topHamWords: [
    { word: 'u', count: 883 },
    { word: 'im', count: 412 },
    { word: 'get', count: 351 },
    { word: 'ok', count: 272 },
    { word: 'go', count: 268 },
    { word: 'dont', count: 259 },
    { word: 'know', count: 236 },
    { word: 'like', count: 229 },
    { word: 'come', count: 225 },
    { word: 'good', count: 222 },
    { word: 'time', count: 199 },
    { word: 'love', count: 191 },
  ],
});

export const HEALTH = Object.freeze({ status: 'ok', modelLoaded: true, version: '1.0.0' });

export const SAMPLE_MESSAGES = Object.freeze([
  {
    id: 'spam-prize',
    label: 'spam',
    title: 'Prize winner',
    text: 'WINNER!! You have been selected to receive a £1000 cash prize. Call 09061701461 now to claim. T&C apply.',
  },
  {
    id: 'spam-txt',
    label: 'spam',
    title: 'Free ringtone',
    text: 'FREE entry to win a new mobile! Txt WIN to 80086 now. Reply STOP to unsubscribe. Only £1.50/msg',
  },
  {
    id: 'spam-urgent',
    label: 'spam',
    title: 'Urgent account',
    text: 'URGENT: Your bank account has been suspended. Click http://secure-verify.example.com to verify your password today!!!',
  },
  {
    id: 'ham-lunch',
    label: 'ham',
    title: 'Lunch plans',
    text: 'Hey, are we still meeting for lunch tomorrow? Let me know what time works for you.',
  },
  {
    id: 'ham-mum',
    label: 'ham',
    title: 'Running late',
    text: "Sorry mum, I'm running a bit late from class. Will be home by 7, see you at dinner.",
  },
  {
    id: 'ham-project',
    label: 'ham',
    title: 'Project notes',
    text: 'Thanks for sending the project notes. I will review them tonight and we can discuss in the meeting.',
  },
]);

export const BATCH_SAMPLE = SAMPLE_MESSAGES.map((s) => s.text).join('\n');
