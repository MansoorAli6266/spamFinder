import { Inbox } from 'lucide-react';
import { cn } from '../../utils/cn';

export const EmptyState = ({ icon: Icon = Inbox, title, description, action, className }) => (
  <div
    className={cn(
      'flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 px-6 py-12 text-center dark:border-slate-700',
      className,
    )}
  >
    <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
      <Icon className="h-6 w-6" aria-hidden="true" />
    </span>
    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
    {description && (
      <p className="mt-1 max-w-sm text-sm text-slate-600 dark:text-slate-400">{description}</p>
    )}
    {action && <div className="mt-5">{action}</div>}
  </div>
);
