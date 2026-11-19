import { cn } from '../../utils/cn';

export const Card = ({ as: Component = 'section', className, children, ...rest }) => (
  <Component
    className={cn(
      'rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-6 dark:border-slate-800 dark:bg-slate-900',
      className,
    )}
    {...rest}
  >
    {children}
  </Component>
);

export const CardHeader = ({
  title,
  description,
  icon: Icon,
  action,
  titleAs: Title = 'h2',
  id,
}) => (
  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
    <div className="flex min-w-0 items-start gap-3">
      {Icon && (
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      )}
      <div className="min-w-0">
        <Title id={id} className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {title}
        </Title>
        {description && (
          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        )}
      </div>
    </div>
    {action}
  </div>
);
