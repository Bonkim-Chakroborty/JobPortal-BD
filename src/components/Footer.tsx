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
      className="bg-white border-t border-slate-200 mt-auto"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-display text-sm font-bold text-slate-900">
            JobPortal BD
          </p>
          <p className="text-xs text-slate-500 mt-1">
            © 2026 JobPortal BD. Aggregating Government &amp; Non-Government job listings across
            Bangladesh.
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs font-medium text-slate-600">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-blue-700 transition-colors cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="hover:text-blue-700 transition-colors cursor-pointer"
          >
            About
          </button>
        </div>
      </div>
    </footer>
  );
}
