import { useId } from 'react';
import { cn } from '../../utils/cn';

/**
 * CSS-only tooltip shown on hover and keyboard focus. Set `focusable` when the child is
 * not itself interactive, so keyboard users can reach the tooltip text too.
 */
export const Tooltip = ({
  content,
  children,
  side = 'top',
  focusable = false,
  className,
  triggerClassName,
}) => {
  const id = useId();
  if (!content) return children;
  return (
    <span className={cn('group relative inline-flex max-w-full', className)}>
      <span
        aria-describedby={id}
        tabIndex={focusable ? 0 : undefined}
        className={cn(
          'max-w-full rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
          triggerClassName,
        )}
      >
        {children}
      </span>
      <span
        id={id}
        role="tooltip"
        className={cn(
          'pointer-events-none invisible absolute left-0 z-30 w-max max-w-xs whitespace-normal break-words rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-normal normal-case text-white opacity-0 shadow-lg transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 dark:bg-slate-100 dark:text-slate-900',
          side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
        )}
      >
        {content}
      </span>
    </span>
  );
};
