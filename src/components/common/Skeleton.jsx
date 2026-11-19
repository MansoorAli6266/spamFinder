import { cn } from '../../utils/cn';

export const Skeleton = ({ className }) => (
  <div
    aria-hidden="true"
    className={cn('animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800', className)}
  />
);

export const SkeletonText = ({ lines = 3, className }) => (
  <div aria-hidden="true" className={cn('space-y-2', className)}>
    {Array.from({ length: lines }, (_, i) => (
      <Skeleton key={i} className={cn('h-3.5', i === lines - 1 ? 'w-2/3' : 'w-full')} />
    ))}
  </div>
);

/** Card-shaped placeholder with a screen-reader status message. */
export const SkeletonCard = ({ lines = 4, className, label = 'Loading…' }) => (
  <div
    role="status"
    className={cn(
      'rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900',
      className,
    )}
  >
    <span className="sr-only">{label}</span>
    <Skeleton className="mb-4 h-5 w-1/3" />
    <SkeletonText lines={lines} />
  </div>
);
