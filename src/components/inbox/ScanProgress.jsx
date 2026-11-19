import { Spinner } from '../common/Spinner';

export const ScanProgress = ({ done, total }) => {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-500/30 dark:bg-indigo-500/10">
      <div className="mb-2 flex items-center justify-between gap-3 text-sm font-medium text-indigo-900 dark:text-indigo-200">
        <span className="inline-flex items-center gap-2">
          <Spinner size="sm" />
          Analyzing emails… {done} / {total}
        </span>
        <span className="tabular-nums">{pct}%</span>
      </div>
      <div
        role="progressbar"
        aria-label="Inbox scan progress"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        className="h-2.5 overflow-hidden rounded-full bg-indigo-100 dark:bg-indigo-950"
      >
        <div
          className="h-full rounded-full bg-indigo-600 transition-[width] duration-300 dark:bg-indigo-400"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
