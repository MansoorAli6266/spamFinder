import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Download, FlaskConical, Inbox, LogOut, ScanSearch, Target } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { ErrorState } from '../components/common/ErrorState';
import { Tabs } from '../components/common/Tabs';
import { BatchSummary } from '../components/batch/BatchSummary';
import { StatCard } from '../components/dataset/StatCard';
import { ModelSelector } from '../components/detector/ModelSelector';
import { DemoSignIn } from '../components/inbox/DemoSignIn';
import { EmailDetailModal } from '../components/inbox/EmailDetailModal';
import { InboxList } from '../components/inbox/InboxList';
import { ScanProgress } from '../components/inbox/ScanProgress';
import { PageHeader } from '../components/layout/PageHeader';
import { useSettings } from '../context/SettingsContext';
import { useDemoInbox } from '../hooks/useDemoInbox';
import { useInboxScan } from '../hooks/useInboxScan';
import { getModelName } from '../utils/constants';
import { downloadCsv, timestampedFilename } from '../utils/exportCsv';
import { formatPercent, getInitials } from '../utils/formatters';

const CSV_COLUMNS = [
  { header: 'Received', accessor: (r) => r.email.receivedAt },
  { header: 'From', accessor: (r) => `${r.email.from.name} <${r.email.from.email}>` },
  { header: 'Subject', accessor: (r) => r.email.subject },
  { header: 'Label', accessor: (r) => r.label },
  { header: 'Confidence', accessor: (r) => r.confidence },
  { header: 'Spam probability', accessor: (r) => r.probabilities.spam },
  { header: 'Demo label', accessor: (r) => r.email.expected },
  { header: 'Model', accessor: (r) => getModelName(r.model) },
];

export const InboxScanPage = () => {
  const { defaultModel } = useSettings();
  const { session, isSignedIn, emails, signIn, isSigningIn, signOut } = useDemoInbox();
  const scan = useInboxScan();
  const [model, setModel] = useState(defaultModel);
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(null);

  const { data, isPending, isError, error, progress } = scan;

  const resultsById = useMemo(
    () => new Map((data?.rows ?? []).map((r) => [r.email.id, r])),
    [data],
  );

  const visibleEmails = useMemo(
    () =>
      filter === 'all' ? emails : emails.filter((e) => resultsById.get(e.id)?.label === filter),
    [emails, filter, resultsById],
  );

  const selectedEmail = selectedId ? emails.find((e) => e.id === selectedId) : null;

  const runScan = () => {
    setFilter('all');
    scan.mutate(
      { emails, model },
      {
        onSuccess: ({ summary }) =>
          toast.success(`Done: ${summary.spam} spam found in ${summary.total} emails`),
      },
    );
  };

  const handleSignOut = () => {
    scan.reset();
    setFilter('all');
    signOut();
  };

  const tabs = data
    ? [
        { id: 'all', label: `All (${data.summary.total})` },
        { id: 'spam', label: `Spam (${data.summary.spam})` },
        { id: 'ham', label: `Not spam (${data.summary.ham})` },
      ]
    : null;

  return (
    <>
      <PageHeader
        icon={Inbox}
        title="Inbox scan"
        description="Sign in to a simulated inbox, then let the model check 100 sample emails for spam in one go."
        actions={
          <Badge tone="warning" icon={FlaskConical}>
            Demo simulation
          </Badge>
        }
      />

      {!isSignedIn ? (
        <DemoSignIn onSignIn={signIn} isSigningIn={isSigningIn} />
      ) : (
        <div className="space-y-6">
          <Card>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white dark:bg-indigo-500 dark:text-slate-950"
                >
                  {getInitials(session.name)}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900 dark:text-white">
                    {session.name}
                  </p>
                  <p className="truncate text-sm text-slate-600 dark:text-slate-400">
                    {session.email} · {emails.length} emails (demo)
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={LogOut}
                  onClick={handleSignOut}
                  disabled={isPending}
                  className="ml-auto lg:ml-2"
                >
                  Sign out
                </Button>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <div className="sm:w-96">
                  <ModelSelector value={model} onChange={setModel} disabled={isPending} />
                </div>
                <Button
                  size="lg"
                  leftIcon={ScanSearch}
                  onClick={runScan}
                  isLoading={isPending}
                  className="sm:min-w-[13rem]"
                >
                  {isPending
                    ? 'Analyzing…'
                    : data
                      ? 'Analyze again'
                      : `Analyze all ${emails.length} emails`}
                </Button>
              </div>
            </div>
          </Card>

          <div aria-live="polite" aria-busy={isPending} className="space-y-6">
            {isPending && <ScanProgress done={progress.done} total={progress.total} />}
            {isError && (
              <ErrorState
                title="The inbox scan failed"
                message={error?.message}
                onRetry={runScan}
              />
            )}
            {data && !isPending && (
              <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                <BatchSummary summary={data.summary} />
                <StatCard
                  icon={Target}
                  label="Agrees with demo labels"
                  value={formatPercent(data.agreed / data.summary.total, 0)}
                  hint={`${data.agreed} of ${data.summary.total} emails match the label they were written with · ${getModelName(data.model)}`}
                />
              </div>
            )}
          </div>

          <Card className="p-0 sm:p-0">
            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">Inbox</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {data
                    ? 'Click any email to see why the model labelled it.'
                    : 'Press Analyze to check every email. Click an email to read it.'}
                </p>
              </div>
              {data && (
                <Button
                  variant="secondary"
                  leftIcon={Download}
                  onClick={() =>
                    downloadCsv(timestampedFilename('inbox-scan'), data.rows, CSV_COLUMNS)
                  }
                >
                  Export CSV
                </Button>
              )}
            </div>
            {tabs ? (
              <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                <Tabs
                  tabs={tabs}
                  value={filter}
                  onChange={setFilter}
                  label="Filter emails"
                  className="[&>[role=tablist]]:mx-5 sm:[&>[role=tablist]]:mx-6"
                >
                  {() => (
                    <div className="border-t border-slate-200 dark:border-slate-800">
                      <InboxList
                        emails={visibleEmails}
                        resultsById={resultsById}
                        onOpen={setSelectedId}
                        label="Scanned emails"
                      />
                    </div>
                  )}
                </Tabs>
              </div>
            ) : (
              <div className="border-t border-slate-200 dark:border-slate-800">
                <InboxList emails={emails} onOpen={setSelectedId} />
              </div>
            )}
          </Card>
        </div>
      )}

      <EmailDetailModal
        email={selectedEmail}
        result={selectedId ? resultsById.get(selectedId) : null}
        onClose={() => setSelectedId(null)}
      />
    </>
  );
};
