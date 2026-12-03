import { Moon, Sun } from 'lucide-react';
import type { PageView } from '../types/job';

interface HeaderProps {
  activePage: PageView;
  savedCount: number;
  isDark: boolean;
  onToggleDark: () => void;
  onNavigate: (page: PageView) => void;
}

/**
 * Clean 3-zone top navigation bar for JobPortal BD with Home, Saved Jobs, About,
 * and a Dark Mode toggle button.
 */
export function Header({
  activePage,
  savedCount,
  isDark,
  onToggleDark,
  onNavigate,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="font-display text-base sm:text-xl font-extrabold tracking-tight text-blue-700 dark:text-blue-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded"
        >
          JobPortal BD
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-2.5 sm:gap-6 text-xs sm:text-sm font-medium"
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
            <span className="font-mono tabular-nums text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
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

        {/* Zone 3: Dark Mode Toggle */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-300 dark:hover:border-blue-600 hover:text-blue-700 dark:hover:text-blue-400 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
