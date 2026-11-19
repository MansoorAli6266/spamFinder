import {
  Brush,
  Database,
  Inbox,
  PieChart,
  ShieldAlert,
  ShieldCheck,
  Split,
  TestTube2,
  Type,
  Dumbbell,
} from 'lucide-react';
import { Card, CardHeader } from '../components/common/Card';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { Skeleton, SkeletonCard } from '../components/common/Skeleton';
import { ClassDistributionChart } from '../components/dataset/ClassDistributionChart';
import { SplitDiagram } from '../components/dataset/SplitDiagram';
import { StatCard } from '../components/dataset/StatCard';
import { TopWordsChart } from '../components/dataset/TopWordsChart';
import { PageHeader } from '../components/layout/PageHeader';
import { useDatasetStats } from '../hooks/useDatasetStats';
import { formatNumber, formatPercent } from '../utils/formatters';

const CLEANING_STEPS = [
  { title: 'Lowercase', description: '"FREE Prize" and "free prize" become the same words.' },
  { title: 'Remove punctuation', description: 'Symbols like !, ? and commas are stripped out.' },
  {
    title: 'Remove stopwords',
    description: 'Very common words (the, is, and) that carry little meaning are dropped.',
  },
  {
    title: 'TF-IDF',
    description:
      'Each word gets a weight: frequent in this message, rare across all messages = important.',
  },
];

export const DatasetInsightsPage = () => {
  const { data, isPending, isError, error, refetch, isFetching } = useDatasetStats();

  const header = (
    <PageHeader
      icon={Database}
      title="Dataset insights"
      description={
        data
          ? `${data.name} — the labelled messages the models learned from.`
          : 'The labelled messages the models learned from.'
      }
    />
  );

  if (isPending) {
    return (
      <>
        {header}
        <div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
          role="status"
          aria-label="Loading dataset stats"
        >
          {Array.from({ length: 5 }, (_, i) => (
            <Skeleton key={i} className="h-24 rounded-2xl" />
          ))}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <SkeletonCard lines={6} />
          <SkeletonCard lines={6} />
        </div>
      </>
    );
  }

  if (isError) {
    return (
      <>
        {header}
        <ErrorState
          title="Could not load dataset stats"
          message={error?.message}
          onRetry={refetch}
          isRetrying={isFetching}
        />
      </>
    );
  }

  if (!data?.total) {
    return (
      <>
        {header}
        <EmptyState
          icon={Database}
          title="No dataset information"
          description="The API did not return dataset statistics."
        />
      </>
    );
  }

  const stats = [
    { label: 'Total messages', value: formatNumber(data.total), icon: Inbox, tone: 'neutral' },
    {
      label: 'Spam',
      value: formatNumber(data.spam),
      hint: formatPercent(data.spam / data.total),
      icon: ShieldAlert,
      tone: 'spam',
    },
    {
      label: 'Not spam',
      value: formatNumber(data.ham),
      hint: formatPercent(data.ham / data.total),
      icon: ShieldCheck,
      tone: 'ham',
    },
    { label: 'Training set', value: formatNumber(data.trainSize), icon: Dumbbell, tone: 'primary' },
    { label: 'Test set', value: formatNumber(data.testSize), icon: TestTube2, tone: 'primary' },
  ];

  return (
    <>
      {header}
      <div className="space-y-6">
        <section aria-label="Dataset numbers" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader icon={PieChart} title="Class distribution" />
            <ClassDistributionChart spam={data.spam} ham={data.ham} />
          </Card>
          <Card>
            <CardHeader
              icon={Type}
              title="Most frequent words"
              description="After cleaning, by class."
            />
            <TopWordsChart spamWords={data.topSpamWords} hamWords={data.topHamWords} />
          </Card>
        </div>

        <Card>
          <CardHeader
            icon={Split}
            title="Train / test split"
            description="80 / 20, so the test score reflects messages the model never saw."
          />
          <SplitDiagram trainSize={data.trainSize} testSize={data.testSize} />
        </Card>

        <Card>
          <CardHeader icon={Brush} title="How the text is cleaned" />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CLEANING_STEPS.map((step, i) => (
              <li key={step.title} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
                <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                  Step {i + 1}
                </p>
                <p className="mt-1 font-semibold text-slate-900 dark:text-white">{step.title}</p>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </>
  );
};
