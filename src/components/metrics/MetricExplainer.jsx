import { METRIC_INFO, METRIC_KEYS } from '../../utils/constants';

export const MetricExplainer = () => (
  <dl className="grid gap-4 sm:grid-cols-2">
    {METRIC_KEYS.map((k) => {
      const { label, definition, formula } = METRIC_INFO[k];
      return (
        <div key={k} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
          <dt className="font-semibold text-slate-900 dark:text-white">{label}</dt>
          <dd className="mt-1 text-sm text-slate-700 dark:text-slate-300">{definition}</dd>
          <dd className="mt-2 font-mono text-xs text-slate-600 dark:text-slate-400">{formula}</dd>
        </div>
      );
    })}
  </dl>
);
