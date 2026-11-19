import { cn } from '../../utils/cn';

const TONES = {
  primary: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300',
  spam: 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-300',
  ham: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  neutral: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
};

export const StatCard = ({ label, value, hint, icon: Icon, tone = 'primary', className }) => (
  <div
    className={cn(
      'flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900',
      className,
    )}
  >
    {Icon && (
      <span
        className={cn(
          'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
          TONES[tone],
        )}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
    )}
    <div className="min-w-0">
      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{label}</p>
      <p className="mt-0.5 text-2xl font-bold tabular-nums tracking-tight text-slate-900 dark:text-white">
        {value}
      </p>
      {hint && <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{hint}</p>}
    </div>
  </div>
);
