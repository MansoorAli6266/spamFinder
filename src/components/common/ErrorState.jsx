import { AlertTriangle, RotateCw } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Button } from './Button';

export const ErrorState = ({
  title = 'Something went wrong',
  message,
  onRetry,
  isRetrying = false,
  className,
}) => (
  <div
    role="alert"
    className={cn(
      'flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50/60 px-6 py-10 text-center dark:border-red-500/30 dark:bg-red-500/5',
      className,
    )}
  >
    <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300">
      <AlertTriangle className="h-6 w-6" aria-hidden="true" />
    </span>
    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
    {message && (
      <p className="mt-1 max-w-md text-sm text-slate-700 dark:text-slate-300">{message}</p>
    )}
    {onRetry && (
      <Button
        variant="secondary"
        className="mt-5"
        onClick={onRetry}
        isLoading={isRetrying}
        leftIcon={RotateCw}
      >
        Retry
      </Button>
    )}
  </div>
);
