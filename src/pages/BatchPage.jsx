import { ListChecks, Rows3 } from 'lucide-react';
import { BatchForm } from '../components/batch/BatchForm';
import { BatchResultsTable } from '../components/batch/BatchResultsTable';
import { BatchSummary } from '../components/batch/BatchSummary';
import { Card } from '../components/common/Card';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { SkeletonCard } from '../components/common/Skeleton';
import { PageHeader } from '../components/layout/PageHeader';
import { useSettings } from '../context/SettingsContext';
import { useBatchPrediction } from '../hooks/useBatchPrediction';
import { LIMITS } from '../utils/constants';

export const BatchPage = () => {
  const { defaultModel } = useSettings();
  const { mutate, data, error, isPending, isError, reset, variables } = useBatchPrediction();

  const renderResults = () => {
    if (isPending) {
      return (
        <div className="space-y-6">
          <SkeletonCard lines={2} label="Checking messages…" />
          <SkeletonCard lines={6} label="Checking messages…" />
        </div>
      );
    }
    if (isError) {
      return (
        <ErrorState
          title="Batch check failed"
          message={error?.message}
          onRetry={() => mutate(variables)}
        />
      );
    }
    if (data) {
      return (
        <div className="space-y-6 animate-fade-in">
          <BatchSummary summary={data.summary} />
          <BatchResultsTable rows={data.rows} />
        </div>
      );
    }
    return (
      <EmptyState
        icon={Rows3}
        title="No batch checked yet"
        description={`Paste up to ${LIMITS.BATCH_MAX_LINES} messages, one per line, and press Check.`}
        className="min-h-[16rem]"
      />
    );
  };

  return (
    <>
      <PageHeader
        icon={ListChecks}
        title="Batch check"
        description={`Classify up to ${LIMITS.BATCH_MAX_LINES} messages at once and export the results as CSV.`}
      />
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Card>
          <BatchForm
            onSubmit={(v) => mutate(v)}
            onClear={reset}
            isSubmitting={isPending}
            initialModel={defaultModel}
          />
        </Card>
        <section aria-live="polite" aria-busy={isPending} aria-label="Batch results">
          {renderResults()}
        </section>
      </div>
    </>
  );
};
