import { cn } from '../../utils/cn';
import { formatNumber } from '../../utils/formatters';

export const CharCounter = ({ id, count, max, min = 0 }) => {
  const over = count > max;
  const near = !over && count > max * 0.9;
  const under = count > 0 && count < min;
  return (
    <p
      id={id}
      className={cn(
        'text-xs tabular-nums',
        over
          ? 'font-semibold text-red-700 dark:text-red-400'
          : near || under
            ? 'text-amber-700 dark:text-amber-400'
            : 'text-slate-600 dark:text-slate-400',
      )}
    >
      {formatNumber(count)} / {formatNumber(max)} characters
      {over && <span className="sr-only"> — over the limit</span>}
    </p>
  );
};
