import { USE_MOCK } from '../../api/axiosClient';
import { useHealth } from '../../hooks/useHealth';
import { cn } from '../../utils/cn';
import { Tooltip } from './Tooltip';

const STATUS = {
  checking: { dot: 'bg-slate-400 animate-pulse', text: 'Checking API…' },
  online: { dot: 'bg-emerald-500', text: 'API online' },
  degraded: { dot: 'bg-amber-500', text: 'Model not loaded' },
  offline: { dot: 'bg-red-500', text: 'API offline' },
};

export const ApiStatusIndicator = ({ showLabel = true, className }) => {
  const { status, data } = useHealth();
  const { dot, text } = STATUS[status];
  const detail = `${text}${data?.version ? ` · v${data.version}` : ''}${USE_MOCK ? ' · mock mode' : ''}`;

  return (
    <Tooltip
      content={detail}
      side="bottom"
      focusable
      className={className}
      triggerClassName="rounded-full"
    >
      <span
        role="status"
        className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
      >
        <span className={cn('h-2 w-2 rounded-full', dot)} aria-hidden="true" />
        <span className={showLabel ? undefined : 'sr-only'}>{text}</span>
        {USE_MOCK && showLabel && (
          <span className="rounded bg-amber-100 px-1 text-[10px] font-semibold uppercase text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
            mock
          </span>
        )}
      </span>
    </Tooltip>
  );
};
