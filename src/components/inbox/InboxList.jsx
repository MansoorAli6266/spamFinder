import { cn } from '../../utils/cn';
import { focusRing } from '../../utils/styles';
import { formatPercent, formatShortDate, getInitials } from '../../utils/formatters';
import { LabelBadge } from '../common/Badge';

const InboxRow = ({ email, result, onOpen }) => {
  const isSpam = result?.label === 'spam';
  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen(email.id)}
        className={cn(
          'flex w-full items-start gap-3 border-l-4 px-4 py-3 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50',
          focusRing,
          'focus-visible:ring-inset focus-visible:ring-offset-0',
          isSpam
            ? 'border-l-red-500 bg-red-50/40 dark:bg-red-500/5'
            : result
              ? 'border-l-emerald-500'
              : 'border-l-transparent',
        )}
      >
        <span
          aria-hidden="true"
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
        >
          {getInitials(email.from.name)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-3">
            <span
              className={cn(
                'truncate text-sm text-slate-900 dark:text-white',
                email.isRead ? 'font-medium' : 'font-bold',
              )}
            >
              {email.from.name}
              {!email.isRead && <span className="sr-only"> (unread)</span>}
            </span>
            <time
              dateTime={email.receivedAt}
              className="shrink-0 text-xs text-slate-600 dark:text-slate-400"
            >
              {formatShortDate(email.receivedAt)}
            </time>
          </span>
          <span
            className={cn(
              'block truncate text-sm text-slate-800 dark:text-slate-200',
              !email.isRead && 'font-semibold',
            )}
          >
            {email.subject}
          </span>
          <span className="block truncate text-sm text-slate-600 dark:text-slate-400">
            {email.snippet}
          </span>
          {result && (
            <span className="mt-1.5 flex items-center gap-2">
              <LabelBadge label={result.label} />
              <span className="text-xs tabular-nums text-slate-600 dark:text-slate-400">
                {formatPercent(result.confidence)} confidence
              </span>
            </span>
          )}
        </span>
      </button>
    </li>
  );
};

/** Email-client style list. `resultsById` (optional) adds a verdict to each row. */
export const InboxList = ({ emails, resultsById, onOpen, label = 'Inbox' }) => (
  <ul
    aria-label={label}
    className="max-h-[40rem] divide-y divide-slate-200 overflow-y-auto dark:divide-slate-800"
  >
    {emails.map((email) => (
      <InboxRow key={email.id} email={email} result={resultsById?.get(email.id)} onOpen={onOpen} />
    ))}
  </ul>
);
