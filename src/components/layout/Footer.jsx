import { APP_NAME, TEAM } from '../../utils/constants';

export const Footer = () => (
  <footer className="border-t border-slate-200 dark:border-slate-800">
    <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-slate-600 sm:px-6 md:flex-row md:items-center md:justify-between dark:text-slate-400">
      <p>
        <span className="font-semibold text-slate-800 dark:text-slate-200">{APP_NAME}</span> ·
        University AI project · {new Date().getFullYear()}
      </p>
      <p>{TEAM.map((m) => m.name).join(' · ')}</p>
    </div>
  </footer>
);
