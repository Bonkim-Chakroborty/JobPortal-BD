import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { PageView } from '../types/job';

interface HeaderProps {
  activePage: PageView;
  savedCount: number;
  isDark: boolean;
  onToggleDark: () => void;
  onNavigate: (page: PageView) => void;
}

/**
 * Responsive 3-zone top navigation bar for JobPortal BD.
 * Desktop (`md+`) displays inline navigation links; mobile (`<md`) uses a collapsible hamburger menu.
 */
export function Header({
  activePage,
  savedCount,
  isDark,
  onToggleDark,
  onNavigate,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const handleMobileNavigate = (page: PageView) => {
    setIsMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-5xl mx-auto px-4 md:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleMobileNavigate('home');
          }}
          className="font-display text-lg md:text-xl font-extrabold tracking-tight text-blue-700 dark:text-blue-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded"
        >
          JobPortal BD
        </a>

        {/* Zone 2: Desktop Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          <button
            type="button"
            aria-current={activePage === 'home' ? 'page' : undefined}
            onClick={() => onNavigate('home')}
            className={`py-2 px-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded ${
              activePage === 'home'
                ? 'text-blue-700 dark:text-blue-400 font-semibold underline'
                : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 hover:underline'
            }`}
          >
            Home
          </button>

          <button
            type="button"
            aria-current={activePage === 'saved' ? 'page' : undefined}
            onClick={() => onNavigate('saved')}
            className={`py-2 px-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded ${
              activePage === 'saved'
                ? 'text-blue-700 dark:text-blue-400 font-semibold underline'
                : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 hover:underline'
            }`}
          >
            Saved Jobs{' '}
            <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
              ({savedCount})
            </span>
          </button>

          <button
            type="button"
            aria-current={activePage === 'about' ? 'page' : undefined}
            onClick={() => onNavigate('about')}
            className={`py-2 px-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded ${
              activePage === 'about'
                ? 'text-blue-700 dark:text-blue-400 font-semibold underline'
                : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 hover:underline'
            }`}
          >
            About
          </button>
        </nav>

        {/* Zone 3: Dark Mode Toggle + Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-300 dark:hover:border-blue-600 hover:text-blue-700 dark:hover:text-blue-400 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden w-11 h-11 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-300 dark:hover:border-blue-600 hover:text-blue-700 dark:hover:text-blue-400 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 space-y-1.5"
        >
          <button
            type="button"
            aria-current={activePage === 'home' ? 'page' : undefined}
            onClick={() => handleMobileNavigate('home')}
            className={`w-full min-h-[44px] px-3 py-2.5 flex items-center justify-between rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              activePage === 'home'
                ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 font-semibold'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span>Home</span>
          </button>

          <button
            type="button"
            aria-current={activePage === 'saved' ? 'page' : undefined}
            onClick={() => handleMobileNavigate('saved')}
            className={`w-full min-h-[44px] px-3 py-2.5 flex items-center justify-between rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              activePage === 'saved'
                ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 font-semibold'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span>Saved Jobs</span>
            <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
              ({savedCount})
            </span>
          </button>

          <button
            type="button"
            aria-current={activePage === 'about' ? 'page' : undefined}
            onClick={() => handleMobileNavigate('about')}
            className={`w-full min-h-[44px] px-3 py-2.5 flex items-center justify-between rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              activePage === 'about'
                ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 font-semibold'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span>About</span>
          </button>
        </nav>
      )}
    </header>
  );
}
