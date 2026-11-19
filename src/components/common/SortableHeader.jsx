import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { cn } from '../../utils/cn';
import { focusRing } from '../../utils/styles';

/** <th> with a sort button and the matching aria-sort value. */
export const SortableHeader = ({ label, sortKey, sort, onSort, className }) => {
  const active = sort.key === sortKey;
  const Icon = !active ? ArrowUpDown : sort.direction === 'asc' ? ArrowUp : ArrowDown;
  return (
    <th
      scope="col"
      aria-sort={active ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}
      className={cn('px-3 py-2.5 text-left', className)}
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={cn(
          'inline-flex items-center gap-1 rounded font-semibold hover:text-slate-900 dark:hover:text-white',
          focusRing,
        )}
      >
        {label}
        <Icon className={cn('h-3.5 w-3.5', !active && 'opacity-50')} aria-hidden="true" />
      </button>
    </th>
  );
};

export const thClasses = 'px-3 py-2.5 text-left font-semibold';
export const tableHeadClasses =
  'bg-slate-50 text-xs uppercase tracking-wide text-slate-600 dark:bg-slate-950 dark:text-slate-400';
