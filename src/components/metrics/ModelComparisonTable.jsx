import { useMemo } from 'react';
import { Star } from 'lucide-react';
import { cn } from '../../utils/cn';
import { METRIC_INFO, METRIC_KEYS } from '../../utils/constants';
import { formatPercent } from '../../utils/formatters';
import { tableHeadClasses, thClasses } from '../common/SortableHeader';
import { BestModelBadge } from './BestModelBadge';

export const ModelComparisonTable = ({ models, bestModelId }) => {
  const bestByMetric = useMemo(
    () => Object.fromEntries(METRIC_KEYS.map((k) => [k, Math.max(...models.map((m) => m[k]))])),
    [models],
  );

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
      <table className="w-full min-w-[34rem] text-sm">
        <caption className="sr-only">
          Model comparison. The best value in each column is marked with a star.
        </caption>
        <thead className={tableHeadClasses}>
          <tr>
            <th scope="col" className={thClasses}>
              Model
            </th>
            {METRIC_KEYS.map((k) => (
              <th key={k} scope="col" className={`${thClasses} text-right`}>
                {METRIC_INFO[k].label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
          {models.map((model) => (
            <tr key={model.id}>
              <th
                scope="row"
                className="px-3 py-3 text-left font-medium text-slate-900 dark:text-white"
              >
                <span className="flex flex-wrap items-center gap-2">
                  {model.name}
                  {model.id === bestModelId && <BestModelBadge />}
                </span>
              </th>
              {METRIC_KEYS.map((k) => {
                const isBest = model[k] === bestByMetric[k];
                return (
                  <td
                    key={k}
                    className={cn(
                      'px-3 py-3 text-right tabular-nums',
                      isBest
                        ? 'bg-indigo-50 font-semibold text-indigo-800 dark:bg-indigo-500/10 dark:text-indigo-200'
                        : 'text-slate-700 dark:text-slate-300',
                    )}
                  >
                    <span className="inline-flex items-center gap-1">
                      {isBest && <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />}
                      {formatPercent(model[k])}
                      {isBest && <span className="sr-only"> (best)</span>}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
