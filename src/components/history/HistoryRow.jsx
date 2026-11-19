import { Trash2 } from 'lucide-react';
import { getModelName, LIMITS } from '../../utils/constants';
import { formatDateTime, formatPercent, truncate } from '../../utils/formatters';
import { LabelBadge } from '../common/Badge';
import { Button } from '../common/Button';
import { focusRing } from '../../utils/styles';
import { cn } from '../../utils/cn';

export const HistoryRow = ({ entry, onOpen, onDelete }) => (
  <tr
    onClick={() => onOpen(entry)}
    className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50"
  >
    <td className="max-w-0 px-3 py-2.5">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpen(entry);
        }}
        className={cn(
          'block w-full truncate rounded text-left text-slate-800 hover:text-indigo-700 dark:text-slate-200 dark:hover:text-indigo-300',
          focusRing,
        )}
      >
        <span className="sr-only">View details: </span>
        {truncate(entry.message ?? '', LIMITS.PREVIEW_CHARS)}
      </button>
    </td>
    <td className="px-3 py-2.5">
      <LabelBadge label={entry.label} />
    </td>
    <td className="px-3 py-2.5 text-right font-medium tabular-nums text-slate-900 dark:text-white">
      {formatPercent(entry.confidence)}
    </td>
    <td className="hidden px-3 py-2.5 text-slate-700 md:table-cell dark:text-slate-300">
      {getModelName(entry.model)}
    </td>
    <td className="hidden whitespace-nowrap px-3 py-2.5 text-slate-600 lg:table-cell dark:text-slate-400">
      <time dateTime={entry.createdAt}>{formatDateTime(entry.createdAt)}</time>
    </td>
    <td className="px-3 py-2.5 text-right">
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-slate-500 hover:text-red-700 dark:hover:text-red-400"
        aria-label={`Delete entry: ${truncate(entry.message ?? '', 40)}`}
        onClick={(e) => {
          e.stopPropagation();
          onDelete(entry);
        }}
      >
        <Trash2 className="h-4 w-4" aria-hidden="true" />
      </Button>
    </td>
  </tr>
);
