import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { focusRing } from '../../utils/styles';
import { cn } from '../../utils/cn';

export const Logo = ({ onClick }) => (
  <Link
    to="/"
    onClick={onClick}
    className={cn(
      'flex items-center gap-2 rounded-lg font-bold text-slate-900 dark:text-white',
      focusRing,
    )}
  >
    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white dark:bg-indigo-500">
      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
    </span>
    <span className="text-base tracking-tight">
      Spam<span className="text-indigo-600 dark:text-indigo-400">Detector</span>
    </span>
  </Link>
);
