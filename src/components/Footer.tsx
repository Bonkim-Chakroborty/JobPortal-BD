import type { PageView } from '../types/job';

interface FooterProps {
  onNavigate: (page: PageView) => void;
}

/**
 * Compact site footer for JobPortal BD.
 */
export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer
      id="footer-info"
      className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-auto transition-colors"
    >
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-7 md:py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
            JobPortal BD
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            © 2026 JobPortal BD. Aggregating Non-Government job listings across Bangladesh.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 md:gap-5 text-xs font-medium text-slate-600 dark:text-slate-400">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="py-2 hover:text-blue-700 dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('saved')}
            className="py-2 hover:text-blue-700 dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            Saved Jobs
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="py-2 hover:text-blue-700 dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            About
          </button>
        </div>
      </div>
    </footer>
  );
}
