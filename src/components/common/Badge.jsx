import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { cn } from '../../utils/cn';
import { LABELS } from '../../utils/constants';

const TONES = {
  neutral:
    'bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
  primary:
    'bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-indigo-500/30',
  spam: 'bg-red-50 text-red-700 ring-red-200 dark:bg-red-500/15 dark:text-red-300 dark:ring-red-500/30',
  ham: 'bg-emerald-50 text-emerald-800 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30',
  warning:
    'bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30',
};

export const Badge = ({ tone = 'neutral', icon: Icon, className, children }) => (
  <span
    className={cn(
      'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset',
      TONES[tone],
      className,
    )}
  >
    {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
    {children}
  </span>
);

/** Spam / Not Spam badge — always text + icon, never colour alone. */
export const LabelBadge = ({ label, className }) => {
  const isSpam = label === 'spam';
  return (
    <Badge
      tone={isSpam ? 'spam' : 'ham'}
      icon={isSpam ? ShieldAlert : ShieldCheck}
      className={className}
    >
      {LABELS[label]?.badge ?? label}
    </Badge>
  );
};
