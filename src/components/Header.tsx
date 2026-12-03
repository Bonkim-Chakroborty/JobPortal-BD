import type { PageView } from '../types/job';

interface HeaderProps {
  activePage: PageView;
  onNavigate: (page: PageView) => void;
  onFindJobs: () => void;
}

const NAV_ITEMS: { id: PageView; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
];

/**
 * Clean 3-zone top navigation bar for JobPortal BD with Home and About links.
 */
export function Header({ activePage, onNavigate, onFindJobs }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded"
        >
          JobPortal BD
        </a>

        {/* Zone 2: Single-line navigation links (visible on mobile and desktop) */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-4 sm:gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
                className={`py-2 px-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded ${
                  isActive
                    ? 'text-blue-700 font-semibold underline'
                    : 'text-slate-600 hover:text-blue-700 hover:underline'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action on tablet/desktop */}
        <div className="hidden sm:flex items-center shrink-0">
          <button
            type="button"
            onClick={onFindJobs}
            className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Find Jobs
          </button>
        </div>
      </div>
    </header>
  );
}
