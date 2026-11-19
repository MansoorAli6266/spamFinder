import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { NAV_LINKS } from '../../utils/constants';
import { Button } from '../common/Button';
import { Logo } from './Logo';
import { navLinkClasses } from '../../utils/styles';
import { SettingsFields } from './SettingsPanel';

/** Mobile navigation drawer (below the lg breakpoint). */
export const Sidebar = ({ isOpen, onClose }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    closeRef.current?.focus();
    const onKeyDown = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="absolute inset-0 bg-slate-950/50 animate-fade-in"
        aria-hidden="true"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className="absolute inset-y-0 left-0 flex w-[85%] max-w-xs flex-col overflow-y-auto bg-white shadow-xl animate-slide-in dark:bg-slate-950 dark:ring-1 dark:ring-slate-800"
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-800">
          <Logo onClick={onClose} />
          <Button
            ref={closeRef}
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
        <nav aria-label="Mobile" className="p-3">
          <ul className="space-y-1">
            {NAV_LINKS.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  onClick={onClose}
                  className={(s) => `${navLinkClasses(s)} block`}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <section
          aria-labelledby="drawer-settings"
          className="mt-auto border-t border-slate-200 p-4 dark:border-slate-800"
        >
          <h2
            id="drawer-settings"
            className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100"
          >
            Settings
          </h2>
          <SettingsFields idPrefix="drawer" />
        </section>
      </aside>
    </div>
  );
};
