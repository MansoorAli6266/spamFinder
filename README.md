# Spam Email Detector — Frontend

React frontend for the **Spam Email Detector** university AI project. Paste an English message and the app
classifies it as **Spam** or **Not Spam (Ham)** with a confidence percentage, compares three classical ML
models (Linear SVM, Naive Bayes, Logistic Regression), and explains the dataset and results.

The UI runs entirely on a **mock API layer** today. When the Node.js + Express backend is ready, switch to it by
changing one environment variable — no code changes.

**Team:** Ali Hamza (Data Lead) · Shahzaib Ali (Model Lead) · Mansoor Ali (Project Holder & Testing Lead) ·
Abdullah Hasan (App & Report Lead)

---

## Quick start

Requires **Node.js 18+** (tested on Node 24).

```bash
npm install
cp .env.example .env      # optional — mock mode is the default
npm run dev               # http://localhost:5173
```

## Scripts

| Script                 | What it does                                   |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Start the Vite dev server                      |
| `npm run build`        | Production build into `dist/`                  |
| `npm run preview`      | Serve the production build locally             |
| `npm run lint`         | ESLint (flat config, React + hooks + Prettier) |
| `npm run lint:fix`     | ESLint with auto-fix                           |
| `npm run format`       | Prettier write                                 |
| `npm run format:check` | Prettier check                                 |
| `npm test`             | Vitest + React Testing Library (single run)    |
| `npm run test:watch`   | Vitest in watch mode                           |

## Environment variables

| Variable            | Default                     | Meaning                                                           |
| ------------------- | --------------------------- | ----------------------------------------------------------------- |
| `VITE_API_BASE_URL` | `http://localhost:5000/api` | Base URL of the Express backend (no trailing slash)               |
| `VITE_USE_MOCK`     | `true`                      | `true` = in-browser mock API · `false` = real HTTP to the backend |

Mock mode is on unless `VITE_USE_MOCK` is exactly `false`, so a fresh clone works without a backend.
Vite reads env vars at startup — **restart `npm run dev` after editing `.env`**.

## Switching from mock to the real backend

1. Start the backend so it serves the [API contract](#api-contract) under `/api`.
2. In `.env`:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   VITE_USE_MOCK=false
   ```
3. Restart `npm run dev`. The navbar status pill drops its **MOCK** tag and shows green once `/health`
   responds.

How it works: every request goes through one axios instance (`src/api/axiosClient.js`). In mock mode that
instance gets a custom axios **adapter** (`src/api/mock/mockAdapter.js`) which answers requests in the browser
with 400–900 ms simulated latency. With `VITE_USE_MOCK=false` no adapter is set, so axios makes normal HTTP
calls. The mock adapter is lazy-loaded and split into its own chunk.

**Backend checklist**

- Enable CORS for the frontend origin (e.g. `http://localhost:5173`).
- Return errors as `{ "error": { "code": "SOME_CODE", "message": "Readable text" } }` with a 4xx/5xx status.
  The axios interceptor turns these, plus network errors and timeouts (15 s), into an `ApiError` with a
  readable `.message`, which the UI shows directly.
- `confidence` and `probabilities` are **0–1 ratios**; the UI formats them as percentages.

## API contract

| Method | Endpoint          | Request                                             | Response                                                                                                                                                               |
| ------ | ----------------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET    | `/health`         | –                                                   | `{ status: "ok", modelLoaded: true, version: "1.0.0" }`                                                                                                                |
| POST   | `/predict`        | `{ message: string, model: "svm" \| "nb" \| "lr" }` | `{ id, label: "spam" \| "ham", confidence: 0–1, probabilities: { spam, ham }, model, topTokens: [{ token, weight }], latencyMs, createdAt }`                           |
| POST   | `/predict/batch`  | `{ messages: string[], model }`                     | `{ results: [...same shape as /predict], summary: { total, spam, ham } }`                                                                                              |
| GET    | `/models/metrics` | –                                                   | `{ models: [{ id, name, accuracy, precision, recall, f1, confusionMatrix: [[TN, FP], [FN, TP]] }], bestModelId, evaluatedOn: { testSize: 1034, note } }`               |
| GET    | `/dataset/stats`  | –                                                   | `{ name: "SMS Spam Collection", total: 5169, spam: 653, ham: 4516, trainSize: 4135, testSize: 1034, topSpamWords: [{ word, count }], topHamWords: [{ word, count }] }` |

Error shape (any endpoint): `{ error: { code, message } }`.

Notes for the backend:

- `topTokens[].weight` > 0 pushes towards spam, < 0 towards ham. The UI highlights positive-weight tokens in
  the message and shows the direction with text and an icon.
- `results` in `/predict/batch` must be in the same order as `messages`.
- Limits the UI enforces (and the mock validates): message 3–5,000 characters after trimming; batch up to 50
  messages.

## Mock mode details

- **Predictions** (`mockPredictor.js`): the message is lowercased and stripped of punctuation, then scored
  against weighted spam and ham keywords, plus signals for URLs, phone numbers, ALL CAPS, `£`/`$`/`€` and
  repeated `!`. Probabilities are kept strictly between 0 and 1, results are deterministic per message, and
  each model is calibrated slightly differently.
- **Metrics:** the headline numbers are the project's early results (SVM 98.7% / 97.6% / 92.4%, NB 98.7% /
  97.6% / 91.6%, LR 98.4% / 98.3% / 88.6% for accuracy / precision / recall). F1 is computed from precision
  and recall. Confusion matrices assume 131 spam / 903 ham in the 1,034 test messages: the SVM matrix matches
  exactly, while NB and LR match to within ±0.1 percentage points because the reported numbers are rounded.
- **See the error state:** put the text `simulate-error` in a message and the mock returns a 503.
- **Demo inbox (`/inbox`):** a _simulated_ sign-in (email only, no password, nothing leaves the browser)
  unlocks 100 built-in dummy emails (`src/api/mock/mockInbox.js`, example domains only). "Analyze" sends
  them through the normal `/predict/batch` API in chunks of 20, so with `VITE_USE_MOCK=false` the real
  model classifies them. The data includes two deliberately tricky emails (a polite scam with no spam
  words, and a genuine "FREE pizza" notice), so the scan shows realistic mistakes (~96% agreement)
  instead of claiming 100%. No real Gmail or other account is ever accessed.

## Features

| Route      | Page              | Highlights                                                                                                                                                   |
| ---------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/`        | Home              | Hero, how-it-works pipeline, key stats, scope                                                                                                                |
| `/detect`  | Detector          | Formik + Yup form, live character counter, non-English warning, model selector, samples, Ctrl/⌘+Enter, gauge, probability bar, highlighted tokens, copy/save |
| `/batch`   | Batch check       | Up to 50 lines, summary + donut, sortable and filterable table, CSV export                                                                                   |
| `/inbox`   | Inbox scan (demo) | Simulated sign-in, 100 dummy emails, one-click analyze with progress bar, spam/not-spam tabs, per-email explanation, agreement score, CSV export             |
| `/history` | History           | localStorage (max 200, respects the setting), debounced search, filters, pagination, detail modal, delete, clear all, CSV export                             |
| `/models`  | Model performance | Comparison table with best values highlighted, grouped bar chart, confusion matrix tabs, metric explainer                                                    |
| `/dataset` | Dataset insights  | Stat cards, class distribution, 80/20 split, top words per class, cleaning steps                                                                             |
| `/about`   | About             | Aim, problem, 8-step pipeline, classical ML vs deep learning, team, limitations, references                                                                  |
| `*`        | 404               | Friendly not-found page                                                                                                                                      |

**Global:** sticky navbar with an API status dot (polls `/health` every 30 s), a settings popover (default
model, save-history toggle; both saved), a dark/light theme toggle (saved, applied before first paint), a
mobile drawer below 1024 px, a skip link, lazy-loaded pages with a Suspense fallback, and an error boundary
that resets on navigation.

**Accessibility:** semantic landmarks and headings, labelled inputs, visible focus rings, keyboard-operable
tabs, modals (focus trap, Esc, focus restore) and segmented controls, `aria-live` result regions, and
spam/ham always shown with text plus an icon, never colour alone. Respects `prefers-reduced-motion`.

## Folder structure

```
src/
  api/
    axiosClient.js        # axios instance, baseURL from env, mock adapter switch, error normalisation (ApiError)
    endpoints.js          # endpoint paths
    spamApi.js            # predictMessage, predictBatch, getModelMetrics, getDatasetStats, getHealth
    mock/
      mockAdapter.js      # axios adapter implementing the contract (400–900 ms latency)
      mockPredictor.js    # keyword/heuristic scorer
      mockData.js         # metrics, dataset stats, top words, sample messages
  hooks/                  # usePrediction, useBatchPrediction, useModelMetrics, useDatasetStats, useHealth,
                          # useHistory, useLocalStorage, useDebounce, useCopyToClipboard, useTheme, useChartTheme
  context/                # ThemeContext, SettingsContext (+ useSettings)
  components/
    layout/               # AppLayout, Navbar, Sidebar, Footer, PageHeader, Logo, SettingsPanel
    common/               # Button, Card, Badge/LabelBadge, Spinner, Skeleton, EmptyState, ErrorState, Modal,
                          # ConfirmDialog, Tooltip, Tabs, ApiStatusIndicator, ThemeToggle, Select, Switch,
                          # Pagination, SortableHeader, ErrorBoundary
    detector/             # MessageForm, CharCounter, ModelSelector, SampleMessages, ResultCard,
                          # ConfidenceGauge, HighlightedMessage, TopTokensList, ProbabilityBar
    batch/                # BatchForm, BatchResultsTable, BatchSummary
    history/              # HistoryTable, HistoryFilters, HistoryRow, HistoryDetailModal
    metrics/              # ModelComparisonTable, MetricsBarChart, ConfusionMatrix, MetricExplainer, BestModelBadge
    dataset/              # ClassDistributionChart, SplitDiagram, TopWordsChart, StatCard
    about/                # PipelineFlow, TeamCard, LimitationsList, ReferencesList, ScopeLists
  pages/                  # Home, Detector, Batch, History, ModelPerformance, DatasetInsights, About, NotFound
  routes/AppRoutes.jsx    # lazy routes + Suspense + ErrorBoundary
  utils/                  # constants, validators (Yup), formatters, exportCsv, collections, styles, cn
  styles/index.css
  test/setup.js
  App.jsx
  main.jsx                # QueryClientProvider, Router, Theme/Settings providers, Toaster
```

## Tests

`npm test` runs 40 tests:

- `MessageForm`: empty, whitespace-only, too short, too long, valid trimmed submit, non-English soft warning
- `mockPredictor`: obvious spam → spam, obvious ham → ham (all three models), contract shape, never 0 or 1
- `mockAdapter`: contract responses, F1 consistency, error normalisation
- `useHistory`: add, dedupe, delete, clear, 200 cap, sync between hook instances
- `ResultCard`: correct badge per label, gauge label, meta, actions
- `App` smoke test: every route renders through the real providers and mock API with **no `console.error`**,
  plus an end-to-end detect → saved-to-history flow

## Before submission

- Fill in each member's **roll number** and **program** in `TEAM` in `src/utils/constants.js` (currently `TBA`).
- Replace the mock metrics and dataset numbers if the final evaluation changes; the backend will then be the
  source of truth.

## Scope

**Does:** read pasted text, classify Spam / Not Spam, show a confidence %, work with English text.
**Does not:** connect to an inbox or phone, delete or block messages, read attachments, images or sender
details, support Urdu or Roman Urdu, use deep learning, or claim 100% accuracy.
