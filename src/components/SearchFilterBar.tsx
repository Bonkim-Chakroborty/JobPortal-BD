import type { RefObject } from 'react';
import { Search, X } from 'lucide-react';
import type { JobFilterType } from '../types/job';

interface SearchFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedType: JobFilterType;
  onTypeChange: (type: JobFilterType) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
}

const FILTER_OPTIONS: JobFilterType[] = ['All', 'Government', 'Non-Government'];

/**
 * Top search input and segmented category filter controls ("All", "Government", "Non-Government").
 */
export function SearchFilterBar({
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeChange,
  searchInputRef,
}: SearchFilterBarProps) {
  return (
    <section
      aria-label="Search and filter jobs"
      className="bg-gradient-to-b from-blue-50 via-blue-50/40 to-slate-50 border-b border-slate-200/80"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="max-w-3xl">
          <h1
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Latest Government &amp;{' '}
            <span className="whitespace-nowrap">Non-Government</span> Jobs in Bangladesh
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
            Browse verified circulars sorted newest first. Search by job title or organization and
            apply directly on official portals.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <label htmlFor="job-search-input" className="sr-only">
              Search jobs by title or company
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              id="job-search-input"
              type="text"
              role="searchbox"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by job title or company..."
              className="w-full h-11 pl-10 pr-10 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 shadow-xs focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-colors"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Segmented Category Filter Buttons */}
          <div
            role="group"
            aria-label="Filter jobs by type"
            className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex items-center p-1 bg-slate-200/75 rounded-lg shrink-0"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedType === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onTypeChange(option)}
                  className={`px-2 sm:px-4 min-h-[38px] sm:min-h-[36px] text-xs sm:text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                    isActive
                      ? 'bg-white text-blue-700 font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
