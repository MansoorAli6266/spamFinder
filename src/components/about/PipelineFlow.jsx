import { ArrowDown, ArrowRight } from 'lucide-react';
import { cn } from '../../utils/cn';

const COLUMNS = {
  5: 'lg:grid-cols-5',
  4: 'lg:grid-cols-4',
};

/**
 * Numbered pipeline steps. Stacks vertically on mobile with down arrows; on large screens
 * it becomes a row (5 steps) or a 4-column grid (8 steps).
 */
export const PipelineFlow = ({ steps, label = 'Pipeline' }) => {
  const columns = steps.length <= 5 ? 5 : 4;
  return (
    <ol aria-label={label} className={cn('grid gap-3 sm:grid-cols-2', COLUMNS[columns])}>
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        const endsRow = (i + 1) % columns === 0;
        return (
          <li key={step.title} className="relative">
            <div
              className={cn(
                'h-full rounded-2xl border p-4',
                isLast
                  ? 'border-indigo-200 bg-indigo-50 dark:border-indigo-500/30 dark:bg-indigo-500/10'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900',
              )}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white dark:bg-indigo-500 dark:text-slate-950">
                {i + 1}
              </span>
              <p className="mt-3 font-semibold text-slate-900 dark:text-white">{step.title}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{step.description}</p>
            </div>
            {!isLast && (
              <>
                <ArrowDown
                  aria-hidden="true"
                  className="mx-auto my-1 h-4 w-4 text-slate-400 sm:hidden"
                />
                {!endsRow && (
                  <ArrowRight
                    aria-hidden="true"
                    className="absolute -right-3 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 rounded-full bg-slate-50 text-slate-400 lg:block dark:bg-slate-950"
                  />
                )}
              </>
            )}
          </li>
        );
      })}
    </ol>
  );
};
