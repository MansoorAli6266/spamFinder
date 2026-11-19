import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { SAMPLE_MESSAGES } from '../../api/mock/mockData';
import { cn } from '../../utils/cn';
import { focusRing } from '../../utils/styles';

export const SampleMessages = ({ onSelect, disabled = false }) => (
  <div>
    <p className="mb-2 text-sm font-medium text-slate-800 dark:text-slate-200">Try a sample</p>
    <ul className="flex flex-wrap gap-2">
      {SAMPLE_MESSAGES.map((sample) => {
        const isSpam = sample.label === 'spam';
        const Icon = isSpam ? ShieldAlert : ShieldCheck;
        return (
          <li key={sample.id}>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onSelect(sample.text)}
              title={sample.text}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-50',
                focusRing,
                isSpam
                  ? 'border-red-200 bg-red-50 text-red-800 hover:bg-red-100 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300 dark:hover:bg-red-500/20'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20',
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {sample.title}
                <span className="sr-only"> (sample {isSpam ? 'spam' : 'not spam'} message)</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  </div>
);
