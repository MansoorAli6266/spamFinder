import { TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from '../../utils/cn';

export const TopTokensList = ({ tokens = [] }) => {
  if (tokens.length === 0) {
    return (
      <p className="text-sm text-slate-600 dark:text-slate-400">
        No strong keywords found — the decision came from the overall pattern of the text.
      </p>
    );
  }

  const max = Math.max(...tokens.map((t) => Math.abs(t.weight)), 0.0001);

  return (
    <ul className="space-y-2.5">
      {tokens.map(({ token, weight }) => {
        const towardsSpam = weight > 0;
        const Icon = towardsSpam ? TrendingUp : TrendingDown;
        return (
          <li
            key={token}
            className="grid grid-cols-[minmax(0,6rem)_1fr_auto] items-center gap-3 text-sm"
          >
            <span className="truncate font-mono font-medium text-slate-900 dark:text-slate-100">
              {token}
            </span>
            <span
              className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
              aria-hidden="true"
            >
              <span
                className={cn(
                  'block h-full rounded-full',
                  towardsSpam ? 'bg-red-500' : 'bg-emerald-500',
                )}
                style={{ width: `${(Math.abs(weight) / max) * 100}%` }}
              />
            </span>
            <span
              className={cn(
                'inline-flex items-center gap-1 text-xs font-medium',
                towardsSpam
                  ? 'text-red-700 dark:text-red-400'
                  : 'text-emerald-700 dark:text-emerald-400',
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {towardsSpam ? 'spam' : 'not spam'}
            </span>
          </li>
        );
      })}
    </ul>
  );
};
