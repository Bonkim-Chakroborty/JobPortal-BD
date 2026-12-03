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
 * Clean bottom pagination controls with Previous / Next buttons and tabular page summary.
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
      className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4"
    >
      <p className="text-sm text-slate-600">
        Showing{' '}
        <span className="font-mono tabular-nums font-semibold text-slate-900">
          {startItem}–{endItem}
        </span>{' '}
        of{' '}
        <span className="font-mono tabular-nums font-semibold text-slate-900">
          {totalItems}
        </span>{' '}
        {totalItems === 1 ? 'job' : 'jobs'}
      </p>

      <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
        <button
          type="button"
          disabled={!hasPrevious}
          onClick={() => onPageChange(currentPage - 1)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[44px] text-sm font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:border-blue-300 hover:text-blue-700 disabled:opacity-45 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Previous</span>
        </button>

        <span className="text-xs sm:text-sm font-mono tabular-nums text-slate-600 whitespace-nowrap">
          Page {currentPage} of {totalPages}
        </span>

        <button
          type="button"
          disabled={!hasNext}
          onClick={() => onPageChange(currentPage + 1)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[44px] text-sm font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:border-blue-300 hover:text-blue-700 disabled:opacity-45 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
