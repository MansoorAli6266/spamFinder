import { useMemo, useState } from 'react';
import { Download, SearchX } from 'lucide-react';
import { ALL, sortBy } from '../../utils/collections';
import { getModelName, LIMITS } from '../../utils/constants';
import { downloadCsv, timestampedFilename } from '../../utils/exportCsv';
import { formatPercent, truncate } from '../../utils/formatters';
import { LabelBadge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { EmptyState } from '../common/EmptyState';
import { Select } from '../common/Select';
import { SortableHeader, tableHeadClasses, thClasses } from '../common/SortableHeader';
import { Tooltip } from '../common/Tooltip';

const LABEL_FILTERS = [
  { value: ALL, label: 'All labels' },
  { value: 'spam', label: 'Spam only' },
  { value: 'ham', label: 'Not spam only' },
];

const CSV_COLUMNS = [
  { header: '#', accessor: (r) => r.index },
  { header: 'Message', accessor: (r) => r.message },
  { header: 'Label', accessor: (r) => r.label },
  { header: 'Confidence', accessor: (r) => r.confidence },
  { header: 'Spam probability', accessor: (r) => r.probabilities.spam },
  { header: 'Model', accessor: (r) => getModelName(r.model) },
  { header: 'Top tokens', accessor: (r) => r.topTokens.map((t) => t.token).join(' ') },
];

export const BatchResultsTable = ({ rows }) => {
  const [sort, setSort] = useState({ key: 'index', direction: 'asc' });
  const [labelFilter, setLabelFilter] = useState(ALL);

  const visible = useMemo(() => {
    const filtered = labelFilter === ALL ? rows : rows.filter((r) => r.label === labelFilter);
    return sortBy(filtered, sort.key, sort.direction);
  }, [rows, labelFilter, sort]);

  const handleSort = (key) =>
    setSort((s) => ({ key, direction: s.key === key && s.direction === 'asc' ? 'desc' : 'asc' }));

  return (
    <Card className="p-0 sm:p-0" aria-labelledby="batch-results-heading">
      <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
        <div>
          <h2
            id="batch-results-heading"
            className="text-base font-semibold text-slate-900 dark:text-white"
          >
            Results
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400" aria-live="polite">
            Showing {visible.length} of {rows.length}
          </p>
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <Select
            id="batch-label-filter"
            label="Filter by label"
            hideLabel
            value={labelFilter}
            onChange={setLabelFilter}
            options={LABEL_FILTERS}
            className="w-44"
          />
          <Button
            variant="secondary"
            leftIcon={Download}
            onClick={() => downloadCsv(timestampedFilename('batch-results'), visible, CSV_COLUMNS)}
            disabled={visible.length === 0}
          >
            Export CSV
          </Button>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="px-5 pb-6">
          <EmptyState icon={SearchX} title="No results match this filter" />
        </div>
      ) : (
        <div className="overflow-x-auto border-t border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[36rem] text-sm">
            <caption className="sr-only">Batch prediction results, sortable by column</caption>
            <thead className={tableHeadClasses}>
              <tr>
                <SortableHeader
                  label="#"
                  sortKey="index"
                  sort={sort}
                  onSort={handleSort}
                  className="w-14"
                />
                <th scope="col" className={thClasses}>
                  Message
                </th>
                <SortableHeader
                  label="Label"
                  sortKey="label"
                  sort={sort}
                  onSort={handleSort}
                  className="w-32"
                />
                <SortableHeader
                  label="Confidence"
                  sortKey="confidence"
                  sort={sort}
                  onSort={handleSort}
                  className="w-32 text-right"
                />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {visible.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="px-3 py-2.5 tabular-nums text-slate-600 dark:text-slate-400">
                    {row.index}
                  </td>
                  <td className="max-w-0 px-3 py-2.5 text-slate-800 dark:text-slate-200">
                    <Tooltip
                      content={
                        row.message.length > LIMITS.PREVIEW_CHARS
                          ? truncate(row.message, 400)
                          : null
                      }
                      focusable
                      className="w-full"
                      triggerClassName="block w-full truncate"
                    >
                      {truncate(row.message, LIMITS.PREVIEW_CHARS)}
                    </Tooltip>
                  </td>
                  <td className="px-3 py-2.5">
                    <LabelBadge label={row.label} />
                  </td>
                  <td className="px-3 py-2.5 text-right font-medium tabular-nums text-slate-900 dark:text-white">
                    {formatPercent(row.confidence)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
};
