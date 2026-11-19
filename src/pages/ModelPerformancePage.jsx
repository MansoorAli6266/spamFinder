import { BarChart3, BookOpen, Grid2x2, Info, Table2 } from 'lucide-react';
import { Card, CardHeader } from '../components/common/Card';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { SkeletonCard } from '../components/common/Skeleton';
import { PageHeader } from '../components/layout/PageHeader';
import { ConfusionMatrix } from '../components/metrics/ConfusionMatrix';
import { MetricExplainer } from '../components/metrics/MetricExplainer';
import { MetricsBarChart } from '../components/metrics/MetricsBarChart';
import { ModelComparisonTable } from '../components/metrics/ModelComparisonTable';
import { useModelMetrics } from '../hooks/useModelMetrics';
import { getModelName } from '../utils/constants';
import { formatNumber } from '../utils/formatters';

export const ModelPerformancePage = () => {
  const { data, isPending, isError, error, refetch, isFetching } = useModelMetrics();

  const header = (
    <PageHeader
      icon={BarChart3}
      title="Model performance"
      description="How the three classical models compare on the held-out test set."
    />
  );

  if (isPending) {
    return (
      <>
        {header}
        <div className="space-y-6">
          <SkeletonCard lines={4} label="Loading metrics…" />
          <SkeletonCard lines={8} label="Loading metrics…" />
        </div>
      </>
    );
  }

  if (isError) {
    return (
      <>
        {header}
        <ErrorState
          title="Could not load model metrics"
          message={error?.message}
          onRetry={refetch}
          isRetrying={isFetching}
        />
      </>
    );
  }

  if (!data?.models?.length) {
    return (
      <>
        {header}
        <EmptyState
          icon={BarChart3}
          title="No metrics available"
          description="The API did not return any evaluated models yet."
        />
      </>
    );
  }

  const { models, bestModelId, evaluatedOn } = data;

  return (
    <>
      {header}
      <div className="space-y-6">
        <p className="flex items-start gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-900 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-200">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {evaluatedOn?.note} Test set: {formatNumber(evaluatedOn?.testSize)} messages. Best
            overall: <strong>{getModelName(bestModelId)}</strong>.
          </span>
        </p>

        <Card>
          <CardHeader
            icon={Table2}
            title="Comparison"
            description="Best value per column is highlighted."
          />
          <ModelComparisonTable models={models} bestModelId={bestModelId} />
        </Card>

        <div className="grid gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader icon={BarChart3} title="Metrics by model" />
            <MetricsBarChart models={models} />
          </Card>
          <Card>
            <CardHeader
              icon={Grid2x2}
              title="Confusion matrix"
              description="Where each model gets it right and wrong."
            />
            <ConfusionMatrix models={models} initialModelId={bestModelId} />
          </Card>
        </div>

        <Card>
          <CardHeader icon={BookOpen} title="What do these numbers mean?" />
          <MetricExplainer />
        </Card>
      </div>
    </>
  );
};
