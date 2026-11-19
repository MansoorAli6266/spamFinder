import { ExternalLink } from 'lucide-react';
import { REFERENCES } from '../../utils/constants';
import { focusRing } from '../../utils/styles';
import { cn } from '../../utils/cn';

export const ReferencesList = ({ items = REFERENCES }) => (
  <ol className="list-decimal space-y-3 pl-5 text-sm text-slate-700 marker:font-semibold marker:text-slate-500 dark:text-slate-300">
    {items.map((ref) => (
      <li key={ref.text}>
        {ref.text}{' '}
        {ref.url && (
          <a
            href={ref.url}
            target="_blank"
            rel="noreferrer noopener"
            className={cn(
              'inline-flex items-center gap-0.5 rounded font-medium text-indigo-700 underline-offset-2 hover:underline dark:text-indigo-300',
              focusRing,
            )}
          >
            Link
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </li>
    ))}
  </ol>
);
