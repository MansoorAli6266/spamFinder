import { useId } from 'react';
import { MODELS } from '../../utils/constants';
import { cn } from '../../utils/cn';

/** Segmented control backed by native radio inputs (arrow keys work out of the box). */
export const ModelSelector = ({
  value,
  onChange,
  name = 'model',
  legend = 'Model',
  disabled = false,
}) => {
  const groupName = `${name}-${useId()}`;
  return (
    <fieldset disabled={disabled}>
      <legend className="mb-1.5 text-sm font-medium text-slate-800 dark:text-slate-200">
        {legend}
      </legend>
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
        {MODELS.map((model) => {
          const checked = value === model.id;
          return (
            <label
              key={model.id}
              className={cn(
                'relative flex min-h-[2.5rem] cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-center text-sm font-medium transition-colors',
                'has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-indigo-500',
                checked
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white',
                disabled && 'cursor-not-allowed opacity-60',
              )}
            >
              <input
                type="radio"
                name={groupName}
                value={model.id}
                checked={checked}
                onChange={() => onChange(model.id)}
                className="sr-only"
              />
              <span className="sm:hidden">{model.shortName}</span>
              <span className="hidden sm:inline">{model.name}</span>
              {model.isBest && (
                <span className="rounded-full bg-indigo-100 px-1.5 py-px text-[10px] font-bold uppercase tracking-wide text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                  Best
                </span>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
};
