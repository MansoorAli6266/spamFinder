import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { formatPercent } from '../../utils/formatters';

/** Spam vs ham split. Labels carry text + icon, not just colour. */
export const ProbabilityBar = ({ probabilities }) => {
  const spam = probabilities?.spam ?? 0;
  const ham = probabilities?.ham ?? 1 - spam;
  return (
    <div>
      <div
        role="img"
        aria-label={`Spam probability ${formatPercent(spam)}, not spam probability ${formatPercent(ham)}`}
        className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
      >
        <div
          className="h-full bg-red-600 transition-[width] duration-700 dark:bg-red-500"
          style={{ width: `${spam * 100}%` }}
        />
        <div
          className="h-full bg-emerald-600 transition-[width] duration-700 dark:bg-emerald-500"
          style={{ width: `${ham * 100}%` }}
        />
      </div>
      <div className="mt-2 flex justify-between gap-4 text-xs font-medium" aria-hidden="true">
        <span className="inline-flex items-center gap-1 text-red-700 dark:text-red-400">
          <ShieldAlert className="h-3.5 w-3.5" /> Spam {formatPercent(spam)}
        </span>
        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
          Not spam {formatPercent(ham)} <ShieldCheck className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
};
