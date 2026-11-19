import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';

export const inputClasses =
  'w-full rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-500 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500';

/** Native select with consistent styling. options: [{ value, label }] */
export const Select = ({ id, label, value, onChange, options, className, hideLabel = false }) => (
  <div className={className}>
    <label
      htmlFor={id}
      className={cn(
        'mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400',
        hideLabel && 'sr-only',
      )}
    >
      {label}
    </label>
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(inputClasses, 'h-10 appearance-none pl-3 pr-9')}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
        aria-hidden="true"
      />
    </div>
  </div>
);
