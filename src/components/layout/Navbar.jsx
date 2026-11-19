import { NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { NAV_LINKS } from '../../utils/constants';
import { navLinkClasses } from '../../utils/styles';
import { ApiStatusIndicator } from '../common/ApiStatusIndicator';
import { Button } from '../common/Button';
import { ThemeToggle } from '../common/ThemeToggle';
import { Logo } from './Logo';
import { SettingsPopover } from './SettingsPanel';

export const Navbar = ({ onOpenMenu }) => (
  <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
    <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="-ml-2 lg:hidden"
        onClick={onOpenMenu}
        aria-label="Open navigation menu"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </Button>
      <Logo />
      <nav aria-label="Main" className="ml-6 hidden lg:block">
        <ul className="flex items-center gap-1">
          {NAV_LINKS.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink to={to} end={end} className={navLinkClasses}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        {/* Full label only where there is room next to the 8 nav links. */}
        <ApiStatusIndicator className="hidden sm:inline-flex lg:hidden xl:inline-flex" />
        <ApiStatusIndicator className="sm:hidden lg:inline-flex xl:hidden" showLabel={false} />
        <div className="hidden lg:block">
          <SettingsPopover />
        </div>
        <ThemeToggle />
      </div>
    </div>
  </header>
);
