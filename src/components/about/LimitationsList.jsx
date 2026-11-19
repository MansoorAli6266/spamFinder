import { AlertTriangle } from 'lucide-react';
import { LIMITATIONS } from '../../utils/constants';

export const LimitationsList = ({ items = LIMITATIONS }) => (
  <ul className="space-y-2.5">
    {items.map((item) => (
      <li
        key={item}
        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
      >
        <AlertTriangle
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
          aria-hidden="true"
        />
        {item}
      </li>
    ))}
  </ul>
);
