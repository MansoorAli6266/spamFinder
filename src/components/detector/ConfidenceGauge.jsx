import { cn } from '../../utils/cn';
import { LABELS } from '../../utils/constants';
import { formatPercent } from '../../utils/formatters';

const SIZE = 132;
const STROKE = 12;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Radial gauge for the confidence of the predicted label. */
export const ConfidenceGauge = ({ confidence, label, size = SIZE }) => {
  const isSpam = label === 'spam';
  const value = Math.min(Math.max(confidence ?? 0, 0), 1);
  const text = formatPercent(value);

  return (
    <figure
      role="img"
      aria-label={`${text} confident this message is ${LABELS[label]?.text ?? label}`}
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} width={size} height={size} className="-rotate-90">
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          strokeWidth={STROKE}
          className="stroke-slate-200 dark:stroke-slate-800"
        />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - value)}
          className={cn(
            'transition-[stroke-dashoffset] duration-700 ease-out',
            isSpam
              ? 'stroke-red-600 dark:stroke-red-500'
              : 'stroke-emerald-600 dark:stroke-emerald-500',
          )}
        />
      </svg>
      <figcaption
        className="absolute inset-0 flex flex-col items-center justify-center"
        aria-hidden="true"
      >
        <span className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
          {text}
        </span>
        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">confidence</span>
      </figcaption>
    </figure>
  );
};
