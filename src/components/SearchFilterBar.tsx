import type { RefObject } from 'react';
import { Search, X } from 'lucide-react';
import type { JobFilterType, SortOption } from '../types/job';

interface SearchFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedType: JobFilterType;
  onTypeChange: (type: JobFilterType) => void;
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  locationOptions: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  categoryOptions: string[];
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
}

const FILTER_OPTIONS: JobFilterType[] = ['All', 'Government', 'Non-Government'];

/**
 * Top search input, sector filter buttons, Location dropdown, Category dropdown, and Sort By dropdown.
 */
export function SearchFilterBar({
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeChange,
  selectedLocation,
  onLocationChange,
  locationOptions,
  selectedCategory,
  onCategoryChange,
  categoryOptions,
  sortBy,
  onSortChange,
  searchInputRef,
}: SearchFilterBarProps) {
  return (
    <section
      aria-label="Search and filter jobs"
      className="bg-gradient-to-b from-blue-50 via-blue-50/40 to-slate-50 dark:from-slate-900 dark:via-slate-900/70 dark:to-slate-950 border-b border-slate-200/80 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-11">
        <div className="max-w-3xl">
          <h1
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Latest Government &amp;{' '}
            <span className="whitespace-nowrap">Non-Government</span> Jobs in Bangladesh
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
            Browse verified circulars across Bangladesh. Filter by sector, location, or category
            and bookmark roles to review later.
          </p>
        </div>

        {/* Row 1: Search Input + Sector Segmented Buttons */}
        <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="relative flex-1">
            <label htmlFor="job-search-input" className="sr-only">
              Search jobs by title or company
            </label>
            <Search
              className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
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
              className="w-full h-11 pl-10 pr-10 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-xs focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-600/20 transition-colors"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter jobs by type"
            className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex items-center p-1 bg-slate-200/75 dark:bg-slate-800 rounded-lg shrink-0"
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
                      ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 font-semibold shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: Location, Category, and Sort By Dropdowns */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label
              htmlFor="location-filter"
              className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"
            >
              Location
            </label>
            <select
              id="location-filter"
              value={selectedLocation}
              onChange={(e) => onLocationChange(e.target.value)}
              className="w-full h-11 px-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 shadow-xs focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-600/20 transition-colors cursor-pointer"
            >
              <option value="All">All Locations</option>
              {locationOptions.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="category-filter"
              className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"
            >
              Category
            </label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="w-full h-11 px-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 shadow-xs focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-600/20 transition-colors cursor-pointer"
            >
              <option value="All">All Categories</option>
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="sort-by-filter"
              className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"
            >
              Sort By
            </label>
            <select
              id="sort-by-filter"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="w-full h-11 px-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 shadow-xs focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-600/20 transition-colors cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="deadline">Deadline</option>
            </select>
          </div>
        </div>
      </div>
    </section>
  );
}
