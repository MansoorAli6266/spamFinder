import toast from 'react-hot-toast';
import {
  Bookmark,
  BookmarkCheck,
  Check,
  Copy,
  Info,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { cn } from '../../utils/cn';
import { getModelName, LABELS } from '../../utils/constants';
import { formatDateTime, formatLatency, formatResultSummary } from '../../utils/formatters';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { Skeleton, SkeletonText } from '../common/Skeleton';
import { ConfidenceGauge } from './ConfidenceGauge';
import { HighlightedMessage } from './HighlightedMessage';
import { ProbabilityBar } from './ProbabilityBar';
import { TopTokensList } from './TopTokensList';

export const ResultMeta = ({ result }) => (
  <dl className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
    <div className="flex gap-1">
      <dt>Model:</dt>
      <dd className="font-medium text-slate-800 dark:text-slate-200">
        {getModelName(result.model)}
      </dd>
    </div>
    <div className="flex gap-1">
      <dt>Latency:</dt>
      <dd className="font-medium text-slate-800 dark:text-slate-200">
        {formatLatency(result.latencyMs)}
      </dd>
    </div>
    <div className="flex gap-1">
      <dt>Checked:</dt>
      <dd className="font-medium text-slate-800 dark:text-slate-200">
        <time dateTime={result.createdAt}>{formatDateTime(result.createdAt)}</time>
      </dd>
    </div>
  </dl>
);

export const VerdictBadge = ({ label, size = 'lg' }) => {
  const isSpam = label === 'spam';
  const Icon = isSpam ? ShieldAlert : ShieldCheck;
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-2xl font-extrabold tracking-wide text-white shadow-sm',
        size === 'lg' ? 'px-4 py-2 text-2xl' : 'px-3 py-1.5 text-lg',
        isSpam ? 'bg-red-600' : 'bg-emerald-700',
      )}
    >
      <Icon className={size === 'lg' ? 'h-7 w-7' : 'h-5 w-5'} aria-hidden="true" />
      <span>{LABELS[label]?.badge ?? label}</span>
    </div>
  );
};

/** The analysis body, shared by the detector result and the history detail modal. */
export const ResultDetails = ({ result, message }) => (
  <div className="space-y-6">
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-center sm:text-left">
        <VerdictBadge label={result.label} />
        <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">
          {LABELS[result.label]?.description}
        </p>
      </div>
      <ConfidenceGauge confidence={result.confidence} label={result.label} />
    </div>

    <ProbabilityBar probabilities={result.probabilities} />

    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <h3 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
          Your message
        </h3>
        <HighlightedMessage message={message} tokens={result.topTokens} />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
          Words that drove the decision
        </h3>
        <TopTokensList tokens={result.topTokens} />
      </div>
    </div>

    <ResultMeta result={result} />
  </div>
);

export const ResultCard = ({ result, message, isSaved = false, onSave, onCheckAnother }) => {
  const { copied, copy } = useCopyToClipboard();

  const handleCopy = async () => {
    const ok = await copy(formatResultSummary(result, message));
    if (ok) toast.success('Result copied to clipboard');
    else toast.error('Could not copy — your browser blocked clipboard access.');
  };

  return (
    <Card className="animate-fade-in" aria-labelledby="result-heading">
      <h2 id="result-heading" className="sr-only">
        Result: {LABELS[result.label]?.text}
      </h2>
      <ResultDetails result={result} message={message} />

      <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200 pt-5 dark:border-slate-800">
        <Button variant="secondary" size="sm" onClick={handleCopy} leftIcon={copied ? Check : Copy}>
          {copied ? 'Copied' : 'Copy result'}
        </Button>
        <Button variant="secondary" size="sm" onClick={onCheckAnother} leftIcon={RotateCcw}>
          Check another
        </Button>
        {isSaved ? (
          <span className="inline-flex h-8 items-center gap-1.5 px-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
            <BookmarkCheck className="h-4 w-4" aria-hidden="true" /> Saved to history
          </span>
        ) : (
          onSave && (
            <Button variant="ghost" size="sm" onClick={onSave} leftIcon={Bookmark}>
              Save
            </Button>
          )
        )}
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
        <Info className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        This tool is a helper, not perfect. Always use your own judgement before acting on a
        message.
      </p>
    </Card>
  );
};

export const ResultCardSkeleton = () => (
  <Card role="status" aria-label="Analyzing message">
    <span className="sr-only">Analyzing message…</span>
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
      <div className="w-full max-w-[14rem] space-y-3">
        <Skeleton className="h-11 w-44" />
        <Skeleton className="h-4 w-56" />
      </div>
      <Skeleton className="h-[132px] w-[132px] rounded-full" />
    </div>
    <Skeleton className="mt-6 h-3 w-full rounded-full" />
    <div className="mt-6 grid gap-6 md:grid-cols-2">
      <Skeleton className="h-32" />
      <SkeletonText lines={5} />
    </div>
  </Card>
);
