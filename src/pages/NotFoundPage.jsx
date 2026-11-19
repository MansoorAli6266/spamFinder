import { Link } from 'react-router-dom';
import { Home, ScanSearch, ShieldQuestion } from 'lucide-react';
import { Button } from '../components/common/Button';

export const NotFoundPage = () => (
  <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
    <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
      <ShieldQuestion className="h-8 w-8" aria-hidden="true" />
    </span>
    <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
      404
    </p>
    <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
      Page not found
    </h1>
    <p className="mt-2 max-w-md text-slate-600 dark:text-slate-400">
      This page doesn&apos;t exist — but unlike spam, that&apos;s nothing to worry about.
    </p>
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <Button as={Link} to="/" leftIcon={Home}>
        Back to home
      </Button>
      <Button as={Link} to="/detect" variant="secondary" leftIcon={ScanSearch}>
        Check a message
      </Button>
    </div>
  </div>
);
