// Single source of truth for model ids/names, limits, labels, colours and copy.

export const APP_NAME = 'Spam Email Detector';
export const APP_VERSION = '1.0.0';

export const MODEL_IDS = Object.freeze({ SVM: 'svm', NB: 'nb', LR: 'lr' });

export const MODELS = Object.freeze([
  { id: MODEL_IDS.SVM, name: 'Linear SVM', shortName: 'SVM', isBest: true },
  { id: MODEL_IDS.NB, name: 'Naive Bayes', shortName: 'NB', isBest: false },
  { id: MODEL_IDS.LR, name: 'Logistic Regression', shortName: 'LR', isBest: false },
]);

export const DEFAULT_MODEL_ID = MODEL_IDS.SVM;

export const getModelName = (id) => MODELS.find((m) => m.id === id)?.name ?? id ?? 'Unknown';

export const LABEL_VALUES = Object.freeze({ SPAM: 'spam', HAM: 'ham' });

export const LABELS = Object.freeze({
  spam: {
    value: 'spam',
    badge: 'SPAM',
    text: 'Spam',
    description: 'This message looks like spam.',
  },
  ham: {
    value: 'ham',
    badge: 'NOT SPAM',
    text: 'Not Spam',
    description: 'This message looks like a normal message.',
  },
});

export const LIMITS = Object.freeze({
  MESSAGE_MIN: 3,
  MESSAGE_MAX: 5000,
  BATCH_MAX_LINES: 50,
  HISTORY_MAX: 200,
  HISTORY_PAGE_SIZE: 10,
  PREVIEW_CHARS: 80,
  NON_ENGLISH_RATIO: 0.3,
  INBOX_SIZE: 100,
  INBOX_CHUNK_SIZE: 20, // emails per /predict/batch request during an inbox scan
});

export const DEMO_INBOX = Object.freeze({
  DEFAULT_EMAIL: 'demo.student@example.com',
  SIGN_IN_DELAY_MS: 900,
});

export const TIMINGS = Object.freeze({
  HEALTH_POLL_MS: 30_000,
  SEARCH_DEBOUNCE_MS: 300,
  COPY_RESET_MS: 2000,
  MOCK_LATENCY_MIN_MS: 400,
  MOCK_LATENCY_MAX_MS: 900,
  REQUEST_TIMEOUT_MS: 15_000,
});

export const STORAGE_KEYS = Object.freeze({
  THEME: 'sed.theme',
  SETTINGS: 'sed.settings',
  HISTORY: 'sed.history',
  DEMO_INBOX_SESSION: 'sed.demoInbox',
});

// Hex values are used by charts (Recharts needs raw colours); Tailwind classes live in components.
export const COLORS = Object.freeze({
  spam: '#dc2626', // red-600
  ham: '#059669', // emerald-600
  primary: '#6366f1', // indigo-500
  muted: '#94a3b8', // slate-400
  grid: '#e2e8f0', // slate-200
  gridDark: '#334155', // slate-700
});

export const MODEL_COLORS = Object.freeze({
  [MODEL_IDS.SVM]: '#6366f1', // indigo-500
  [MODEL_IDS.NB]: '#0ea5e9', // sky-500
  [MODEL_IDS.LR]: '#f59e0b', // amber-500
});

export const METRIC_KEYS = Object.freeze(['accuracy', 'precision', 'recall', 'f1']);

export const METRIC_INFO = Object.freeze({
  accuracy: {
    label: 'Accuracy',
    definition: 'Of all messages, how many did the model label correctly?',
    formula: '(TP + TN) / all messages',
  },
  precision: {
    label: 'Precision',
    definition: 'Of the messages called spam, how many really were spam?',
    formula: 'TP / (TP + FP)',
  },
  recall: {
    label: 'Recall',
    definition: 'Of the real spam messages, how many did the model catch?',
    formula: 'TP / (TP + FN)',
  },
  f1: {
    label: 'F1 score',
    definition: 'A single score that balances precision and recall (their harmonic mean).',
    formula: '2 × (Precision × Recall) / (Precision + Recall)',
  },
});

export const NAV_LINKS = Object.freeze([
  { to: '/', label: 'Home', end: true },
  { to: '/detect', label: 'Detect' },
  { to: '/batch', label: 'Batch' },
  { to: '/inbox', label: 'Inbox' },
  { to: '/history', label: 'History' },
  { to: '/models', label: 'Models' },
  { to: '/dataset', label: 'Dataset' },
  { to: '/about', label: 'About' },
]);

export const SCOPE = Object.freeze({
  will: [
    'Read a message you paste into the box',
    'Classify it as Spam or Not Spam',
    'Show how confident the model is (as a percentage)',
    'Work with English text',
  ],
  wont: [
    'Connect to your inbox or phone',
    'Delete or block any messages',
    'Read attachments, images or sender details',
    'Support Urdu or Roman Urdu',
    'Use deep learning models',
    'Claim 100% accuracy — it can make mistakes',
  ],
});

export const HOME_PIPELINE = Object.freeze([
  { title: 'Message', description: 'You paste an English message' },
  { title: 'Clean text', description: 'Lowercase, strip punctuation & stopwords' },
  { title: 'TF-IDF', description: 'Turn words into weighted numbers' },
  { title: 'Model', description: 'Linear SVM, Naive Bayes or Logistic Regression' },
  { title: 'Result', description: 'Spam / Not Spam with confidence' },
]);

export const FULL_PIPELINE = Object.freeze([
  { title: 'Dataset', description: 'SMS Spam Collection — 5,169 labelled messages' },
  { title: 'Cleaning', description: 'Lowercase, remove punctuation and stopwords, deduplicate' },
  { title: 'TF-IDF', description: 'Convert text to word-importance vectors' },
  { title: 'Split', description: '80% training / 20% testing' },
  { title: 'Training', description: 'Naive Bayes, Logistic Regression and Linear SVM' },
  { title: 'Evaluation', description: 'Accuracy, precision, recall, F1, confusion matrix' },
  { title: 'Web App', description: 'React UI talking to a Node.js + Express API' },
  { title: 'Result', description: 'Spam / Not Spam with a confidence percentage' },
]);

// Roll numbers and programme are placeholders — fill them in before submission.
export const TEAM = Object.freeze([
  {
    name: 'Ali Hamza',
    rollNo: 'TBA',
    program: 'TBA',
    role: 'Data Lead',
    responsibilities: [
      'Dataset collection and licensing check',
      'Text cleaning and preprocessing',
      'Exploratory data analysis and word statistics',
    ],
  },
  {
    name: 'Shahzaib Ali',
    rollNo: 'TBA',
    program: 'TBA',
    role: 'Model Lead',
    responsibilities: [
      'TF-IDF feature extraction',
      'Training Naive Bayes, Logistic Regression and Linear SVM',
      'Model evaluation and comparison',
    ],
  },
  {
    name: 'Mansoor Ali',
    rollNo: 'TBA',
    program: 'TBA',
    role: 'Project Holder & Testing Lead',
    responsibilities: [
      'Project coordination and milestones',
      'Test planning and quality assurance',
      'Verifying results and edge cases',
    ],
  },
  {
    name: 'Abdullah Hasan',
    rollNo: 'TBA',
    program: 'TBA',
    role: 'App & Report Lead',
    responsibilities: [
      'Web application and API integration',
      'User interface and usability',
      'Final project report',
    ],
  },
]);

export const LIMITATIONS = Object.freeze([
  'Trained on SMS messages, so long emails may be scored less reliably.',
  'English only — Urdu, Roman Urdu and other languages are not supported.',
  'Results come from a single 80/20 split; cross-validation is planned.',
  'Spammers change their wording over time; the model needs retraining to keep up.',
  'Only the message text is used — sender, links and attachments are not inspected.',
  'Classical bag-of-words models do not understand context or sarcasm.',
]);

export const REFERENCES = Object.freeze([
  {
    text: 'Almeida, T. A., Hidalgo, J. M. G., & Yamakami, A. (2011). Contributions to the Study of SMS Spam Filtering: New Collection and Results. Proceedings of the 11th ACM Symposium on Document Engineering.',
    url: 'https://archive.ics.uci.edu/dataset/228/sms+spam+collection',
  },
  {
    text: 'Pedregosa, F. et al. (2011). Scikit-learn: Machine Learning in Python. Journal of Machine Learning Research, 12, 2825–2830.',
    url: 'https://scikit-learn.org/',
  },
  {
    text: 'Manning, C. D., Raghavan, P., & Schütze, H. (2008). Introduction to Information Retrieval. Cambridge University Press (TF-IDF, Naive Bayes text classification).',
    url: 'https://nlp.stanford.edu/IR-book/',
  },
  {
    text: 'Devlin, J. et al. (2019). BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding. NAACL-HLT (future work).',
    url: 'https://arxiv.org/abs/1810.04805',
  },
]);
