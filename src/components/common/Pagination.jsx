import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './Button';

export const Pagination = ({ page, pageCount, onPageChange, totalItems, pageSize }) => {
  if (pageCount <= 1) return null;
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, totalItems);
  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-slate-600 dark:text-slate-400">
        {from}–{to} of {totalItems}
      </p>
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          leftIcon={ChevronLeft}
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
        >
          Prev
        </Button>
        <span
          className="min-w-[4.5rem] text-center text-sm tabular-nums text-slate-700 dark:text-slate-300"
          aria-current="page"
        >
          {page} / {pageCount}
        </span>
        <Button
          variant="secondary"
          size="sm"
          rightIcon={ChevronRight}
          onClick={() => onPageChange(page + 1)}
          disabled={page >= pageCount}
          aria-label="Next page"
        >
          Next
        </Button>
      </div>
    </nav>
  );
};
