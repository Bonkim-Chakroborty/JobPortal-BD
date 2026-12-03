import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  startItem: number;
  endItem: number;
  totalItems: number;
  hasPrevious: boolean;
  hasNext: boolean;
  onPageChange: (page: number) => void;
}

/**
 * Sticky bottom pagination bar with mobile-friendly 44px+ tap targets and responsive wrapping.
 */
export function Pagination({
  currentPage,
  totalPages,
  startItem,
  endItem,
  totalItems,
  hasPrevious,
  hasNext,
  onPageChange,
}: PaginationProps) {
  if (totalItems === 0) return null;

  return (
    <nav
      aria-label="Job list pagination"
      className="sticky bottom-0 z-20 mt-6 -mx-4 md:-mx-8 px-4 md:px-8 py-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-t border-slate-200 dark:border-slate-800 shadow-[0_-4px_12px_-4px_rgba(15,23,42,0.06)] dark:shadow-[0_-4px_12px_-4px_rgba(0,0,0,0.45)] flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 transition-colors"
    >
      <p className="hidden sm:block text-sm text-slate-600 dark:text-slate-400">
        Showing{' '}
        <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
          {startItem}–{endItem}
        </span>{' '}
        of{' '}
        <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
          {totalItems}
        </span>{' '}
        {totalItems === 1 ? 'job' : 'jobs'}
      </p>

      <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto justify-between sm:justify-end">
        <button
          type="button"
          disabled={!hasPrevious}
          onClick={() => onPageChange(currentPage - 1)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] flex-1 sm:flex-initial text-sm font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-blue-300 dark:hover:border-blue-600 hover:text-blue-700 dark:hover:text-blue-400 disabled:opacity-45 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Previous</span>
        </button>

        <span className="px-2 text-xs sm:text-sm font-mono tabular-nums text-slate-600 dark:text-slate-400 whitespace-nowrap">
          Page {currentPage} of {totalPages}
        </span>

        <button
          type="button"
          disabled={!hasNext}
          onClick={() => onPageChange(currentPage + 1)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] flex-1 sm:flex-initial text-sm font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-blue-300 dark:hover:border-blue-600 hover:text-blue-700 dark:hover:text-blue-400 disabled:opacity-45 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
