import { useState } from 'react';
import { formatNumber, formatPercent } from '../../utils/formatters';
import { Tabs } from '../common/Tabs';

const CELLS = {
  TN: { name: 'True negative', meaning: 'Normal messages correctly let through', correct: true },
  FP: {
    name: 'False positive',
    meaning: 'Normal messages wrongly flagged as spam',
    correct: false,
  },
  FN: { name: 'False negative', meaning: 'Spam that slipped through', correct: false },
  TP: { name: 'True positive', meaning: 'Spam correctly caught', correct: true },
};

/** Log-scaled heat so small error counts are still visible next to ~900 TNs. */
const heat = (value, max) => 0.08 + 0.82 * (Math.log1p(value) / Math.log1p(max));

const MatrixCell = ({ code, value, max, total }) => {
  const info = CELLS[code];
  const alpha = heat(value, max);
  // White text only on the darkest cells, so contrast stays above WCAG AA in both themes.
  const strong = alpha >= 0.8;
  return (
    <td
      className="relative h-28 rounded-xl p-0 align-middle sm:h-32"
      style={{ backgroundColor: `rgba(67, 56, 202, ${alpha})` }}
    >
      <div
        className={`flex h-full flex-col items-center justify-center gap-0.5 p-2 text-center ${strong ? 'text-white' : 'text-slate-900 dark:text-slate-100'}`}
      >
        <span className="text-xs font-bold uppercase tracking-wider opacity-90">
          {code}{' '}
          <span className="font-medium normal-case">· {info.correct ? 'correct' : 'error'}</span>
        </span>
        <span className="text-2xl font-extrabold tabular-nums sm:text-3xl">
          {formatNumber(value)}
        </span>
        <span className="text-[11px] opacity-90">{formatPercent(value / total)} of test set</span>
        <span className="mt-0.5 hidden text-[11px] leading-tight opacity-90 sm:block">
          {info.meaning}
        </span>
      </div>
    </td>
  );
};

export const ConfusionMatrix = ({ models, initialModelId }) => {
  const [active, setActive] = useState(initialModelId ?? models[0]?.id);
  const tabs = models.map((m) => ({ id: m.id, label: m.name }));

  return (
    <Tabs tabs={tabs} value={active} onChange={setActive} label="Choose a model">
      {(id) => {
        const model = models.find((m) => m.id === id);
        if (!model) return null;
        const [[tn, fp], [fn, tp]] = model.confusionMatrix;
        const total = tn + fp + fn + tp;
        const max = Math.max(tn, fp, fn, tp);
        return (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[20rem] table-fixed border-separate border-spacing-1.5 text-sm">
              <caption className="mb-2 text-left text-sm text-slate-600 dark:text-slate-400">
                {model.name} on {formatNumber(total)} test messages. Rows are the true label,
                columns are the model&apos;s prediction.
              </caption>
              <thead>
                <tr>
                  <td className="w-24 sm:w-32" />
                  <th
                    scope="col"
                    className="pb-1 text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Predicted: Not spam
                  </th>
                  <th
                    scope="col"
                    className="pb-1 text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Predicted: Spam
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th
                    scope="row"
                    className="pr-2 text-right text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Actual: Not spam
                  </th>
                  <MatrixCell code="TN" value={tn} max={max} total={total} />
                  <MatrixCell code="FP" value={fp} max={max} total={total} />
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="pr-2 text-right text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Actual: Spam
                  </th>
                  <MatrixCell code="FN" value={fn} max={max} total={total} />
                  <MatrixCell code="TP" value={tp} max={max} total={total} />
                </tr>
              </tbody>
            </table>
            <dl className="mt-4 grid gap-2 text-xs text-slate-600 sm:grid-cols-2 dark:text-slate-400">
              {Object.entries(CELLS).map(([code, info]) => (
                <div key={code} className="flex gap-1.5">
                  <dt className="font-semibold text-slate-800 dark:text-slate-200">
                    {code} ({info.name}):
                  </dt>
                  <dd>{info.meaning}</dd>
                </div>
              ))}
            </dl>
          </div>
        );
      }}
    </Tabs>
  );
};
