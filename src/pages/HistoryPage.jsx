import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Download, History, Info, ScanSearch, SearchX, Trash2 } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { EmptyState } from '../components/common/EmptyState';
import { Pagination } from '../components/common/Pagination';
import { HistoryDetailModal } from '../components/history/HistoryDetailModal';
import { HistoryFilters } from '../components/history/HistoryFilters';
import { HistoryTable } from '../components/history/HistoryTable';
import { PageHeader } from '../components/layout/PageHeader';
import { useSettings } from '../context/SettingsContext';
import { useDebounce } from '../hooks/useDebounce';
import { useHistory } from '../hooks/useHistory';
import { ALL, filterHistory, paginate } from '../utils/collections';
import { getModelName, LIMITS, TIMINGS } from '../utils/constants';
import { downloadCsv, timestampedFilename } from '../utils/exportCsv';

const CSV_COLUMNS = [
  { header: 'Date', accessor: (e) => e.createdAt },
  { header: 'Message', accessor: (e) => e.message },
  { header: 'Label', accessor: (e) => e.label },
  { header: 'Confidence', accessor: (e) => e.confidence },
  { header: 'Spam probability', accessor: (e) => e.probabilities?.spam },
  { header: 'Model', accessor: (e) => getModelName(e.model) },
  { header: 'Latency (ms)', accessor: (e) => e.latencyMs },
];

export const HistoryPage = () => {
  const { history, removeEntry, clearHistory } = useHistory();
  const { saveHistory, setSaveHistory } = useSettings();

  const [search, setSearch] = useState('');
  const [label, setLabel] = useState(ALL);
  const [model, setModel] = useState(ALL);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const debouncedSearch = useDebounce(search, TIMINGS.SEARCH_DEBOUNCE_MS);

  const filtered = useMemo(
    () => filterHistory(history, { search: debouncedSearch, label, model }),
    [history, debouncedSearch, label, model],
  );
  const {
    items,
    page: currentPage,
    pageCount,
  } = paginate(filtered, page, LIMITS.HISTORY_PAGE_SIZE);

  const withPageReset = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  const handleDelete = (entry) => {
    removeEntry(entry.id);
    setSelected(null);
    toast.success('Entry deleted');
  };

  const handleClear = () => {
    clearHistory();
    setPage(1);
    toast.success('History cleared');
  };

  const isFiltering = Boolean(debouncedSearch.trim()) || label !== ALL || model !== ALL;

  return (
    <>
      <PageHeader
        icon={History}
        title="History"
        description={`Your recent checks, saved only in this browser (up to ${LIMITS.HISTORY_MAX}).`}
        actions={
          history.length > 0 && (
            <>
              <Button
                variant="secondary"
                leftIcon={Download}
                onClick={() =>
                  downloadCsv(timestampedFilename('spam-history'), filtered, CSV_COLUMNS)
                }
                disabled={filtered.length === 0}
              >
                Export CSV
              </Button>
              <Button variant="danger" leftIcon={Trash2} onClick={() => setConfirmClear(true)}>
                Clear all
              </Button>
            </>
          )
        }
      />

      {!saveHistory && (
        <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 sm:flex-row sm:items-center sm:justify-between dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
          <p className="flex items-start gap-2">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            History saving is turned off. New checks won&apos;t be added automatically.
          </p>
          <Button size="sm" variant="secondary" onClick={() => setSaveHistory(true)}>
            Turn on
          </Button>
        </div>
      )}

      {history.length === 0 ? (
        <EmptyState
          icon={History}
          title="No history yet"
          description="Results you check on the Detect page will show up here."
          action={
            <Button as={Link} to="/detect" leftIcon={ScanSearch}>
              Check a message
            </Button>
          }
        />
      ) : (
        <Card className="space-y-5">
          <HistoryFilters
            search={search}
            onSearchChange={withPageReset(setSearch)}
            label={label}
            onLabelChange={withPageReset(setLabel)}
            model={model}
            onModelChange={withPageReset(setModel)}
          />
          <p className="text-sm text-slate-600 dark:text-slate-400" aria-live="polite">
            {isFiltering
              ? `${filtered.length} of ${history.length} entries match`
              : `${history.length} entries`}
          </p>
          {items.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No entries match your filters"
              description="Try a different search or reset the filters."
              action={
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSearch('');
                    setLabel(ALL);
                    setModel(ALL);
                    setPage(1);
                  }}
                >
                  Reset filters
                </Button>
              }
            />
          ) : (
            <HistoryTable entries={items} onOpen={setSelected} onDelete={handleDelete} />
          )}
          <Pagination
            page={currentPage}
            pageCount={pageCount}
            onPageChange={setPage}
            totalItems={filtered.length}
            pageSize={LIMITS.HISTORY_PAGE_SIZE}
          />
        </Card>
      )}

      <HistoryDetailModal
        entry={selected}
        onClose={() => setSelected(null)}
        onDelete={handleDelete}
      />
      <ConfirmDialog
        isOpen={confirmClear}
        onClose={() => setConfirmClear(false)}
        onConfirm={handleClear}
        title="Clear all history?"
        message={`This permanently deletes all ${history.length} saved results from this browser. This cannot be undone.`}
        confirmLabel="Clear all"
      />
    </>
  );
};
