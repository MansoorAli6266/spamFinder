import { Info } from 'lucide-react';
import { LABELS } from '../../utils/constants';
import { formatDateTime } from '../../utils/formatters';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { ResultDetails } from '../detector/ResultCard';

export const EmailDetailModal = ({ email, result, onClose }) => (
  <Modal
    isOpen={Boolean(email)}
    onClose={onClose}
    title={email?.subject ?? ''}
    description={email ? `From ${email.from.name} <${email.from.email}>` : undefined}
    size="lg"
    footer={
      <Button onClick={onClose} data-autofocus>
        Close
      </Button>
    }
  >
    {email && (
      <div className="space-y-5">
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Received <time dateTime={email.receivedAt}>{formatDateTime(email.receivedAt)}</time>
        </p>
        {result ? (
          <>
            <ResultDetails result={result} message={`${email.subject}\n\n${email.body}`} />
            {result.label !== email.expected && (
              <p className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                The model got this one wrong: this demo email was written as{' '}
                {LABELS[email.expected].text}. A good example of why the tool is a helper, not
                perfect.
              </p>
            )}
          </>
        ) : (
          <>
            <p className="whitespace-pre-wrap rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-800 dark:bg-slate-950 dark:text-slate-200">
              {email.body}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Analyze the inbox to see the model&apos;s verdict for this email.
            </p>
          </>
        )}
      </div>
    )}
  </Modal>
);
