/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Header } from './components/Header';
import { SearchFilterBar } from './components/SearchFilterBar';
import { JobCard } from './components/JobCard';
import { JobDetailsModal } from './components/JobDetailsModal';
import { Pagination } from './components/Pagination';
import { SavedJobsPage } from './components/SavedJobsPage';
import { AboutPage } from './components/AboutPage';
import { Footer } from './components/Footer';
import { fetchJobsFromSupabase } from './services/supabaseJobs';
import type { Job, JobFilterType, PageView, SortOption } from './types/job';
import {
  filterAndSortJobs,
  getCategoryOptions,
  getLocationOptions,
  JOBS_PER_PAGE,
  paginateItems,
  toggleSavedJob,
} from './utils/jobFilters';

const THEME_STORAGE_KEY = 'jobportal_bd_theme';
const SAVED_JOBS_STORAGE_KEY = 'jobportal_bd_saved_jobs';

function readInitialTheme(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  } catch {
    return false;
  }
}

function readSavedJobs(): Job[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SAVED_JOBS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const SORT_LABELS: Record<SortOption, string> = {
  newest: 'Sorted by posted date: newest first',
  oldest: 'Sorted by posted date: oldest first',
  deadline: 'Sorted by application deadline',
};

/**
 * JobPortal BD — Single-Page Application (Supabase-Backed)
 * --------------------------------------------------------
 * Fetches live job records from the Supabase `jobs` table on page load,
 * with advanced search/location/category filters, sorting, 20-per-page sticky pagination,
 * Job Details modal, Dark Mode toggle, and Local Storage Saved Jobs bookmarks.
 *
 * Scraper Integration Notes:
 * When the external scraper inserts new rows into the Supabase `jobs` table
 * (`id, title, company, type, location, source, apply_link, posted_date, description, category, employment_type, salary, deadline`),
 * they are automatically loaded on page load, paginated at 20 per page,
 * and searchable/filterable client-side.
 */
export default function App() {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [isDark, setIsDark] = useState<boolean>(readInitialTheme);
  const [savedJobs, setSavedJobs] = useState<Job[]>(readSavedJobs);

  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedType, setSelectedType] = useState<JobFilterType>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Sync dark mode class on <html> and persist preference
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [isDark]);

  // Persist bookmarked jobs in Local Storage
  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_JOBS_STORAGE_KEY, JSON.stringify(savedJobs));
    } catch {
      // Ignore storage failures
    }
  }, [savedJobs]);

  const loadJobs = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const fetchedJobs = await fetchJobsFromSupabase();
      setJobs(fetchedJobs);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to load jobs right now.';
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadJobs();
  }, [loadJobs]);

  const savedIds = useMemo(
    () => new Set(savedJobs.map((item) => item.id)),
    [savedJobs]
  );

  const locationOptions = useMemo(() => getLocationOptions(jobs), [jobs]);
  const categoryOptions = useMemo(() => getCategoryOptions(jobs), [jobs]);

  const visibleJobs = useMemo(
    () =>
      filterAndSortJobs(
        jobs,
        searchQuery,
        selectedType,
        selectedLocation,
        selectedCategory,
        sortBy
      ),
    [jobs, searchQuery, selectedType, selectedLocation, selectedCategory, sortBy]
  );

  const paginated = useMemo(
    () => paginateItems(visibleJobs, currentPage, JOBS_PER_PAGE),
    [visibleJobs, currentPage]
  );

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleTypeChange = (type: JobFilterType) => {
    setSelectedType(type);
    setCurrentPage(1);
  };

  const handleLocationChange = (location: string) => {
    setSelectedLocation(location);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSortChange = (sort: SortOption) => {
    setSortBy(sort);
    setCurrentPage(1);
  };

  const handleToggleSave = (job: Job) => {
    setSavedJobs((prev) => toggleSavedJob(prev, job));
  };

  const handleNavigate = (page: PageView) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    const section = document.getElementById('jobs-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedType('All');
    setSelectedLocation('All');
    setSelectedCategory('All');
    setSortBy('newest');
    setCurrentPage(1);
  };

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedType !== 'All' ||
    selectedLocation !== 'All' ||
    selectedCategory !== 'All';

  return (
    <div
      id="top"
      className="min-h-screen flex flex-col overflow-x-clip bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
    >
      <Header
        activePage={activePage}
        savedCount={savedJobs.length}
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {activePage === 'about' ? (
          <AboutPage onBrowseJobs={() => handleNavigate('home')} />
        ) : activePage === 'saved' ? (
          <SavedJobsPage
            savedJobs={savedJobs}
            onSelectJob={setSelectedJob}
            onToggleSave={handleToggleSave}
            onBrowseJobs={() => handleNavigate('home')}
          />
        ) : (
          <>
            <SearchFilterBar
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              selectedType={selectedType}
              onTypeChange={handleTypeChange}
              selectedLocation={selectedLocation}
              onLocationChange={handleLocationChange}
              locationOptions={locationOptions}
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
              categoryOptions={categoryOptions}
              sortBy={sortBy}
              onSortChange={handleSortChange}
              searchInputRef={searchInputRef}
            />

            {/* Job Listings Container */}
            <section
              id="jobs-section"
              aria-label="Job listings"
              className="max-w-5xl mx-auto px-4 md:px-8 pt-6 pb-4 md:pt-10"
            >
              {/* List Summary Row */}
              {!isLoading && !errorMessage && (
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Showing{' '}
                    <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                      {paginated.items.length}
                    </span>{' '}
                    of{' '}
                    <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                      {paginated.totalItems}
                    </span>{' '}
                    {paginated.totalItems === 1 ? 'job' : 'jobs'}
                    {selectedType !== 'All' ? ` in ${selectedType}` : ''}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {SORT_LABELS[sortBy]}
                  </p>
                </div>
              )}

              {/* Loading, Error, Populated, or Empty State */}
              {isLoading ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-6 py-14 flex flex-col items-center justify-center text-center"
                >
                  <Loader2
                    className="w-7 h-7 text-blue-600 dark:text-blue-400 animate-spin"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                    Loading jobs...
                  </p>
                </div>
              ) : errorMessage ? (
                <div
                  role="alert"
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-6 py-12 text-center"
                >
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Could not load job listings
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                    {errorMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => void loadJobs()}
                    className="mt-5 inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Try again
                  </button>
                </div>
              ) : paginated.items.length > 0 ? (
                <>
                  <div className="space-y-4">
                    {paginated.items.map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                        isSaved={savedIds.has(job.id)}
                        onSelectJob={setSelectedJob}
                        onToggleSave={handleToggleSave}
                      />
                    ))}
                  </div>

                  <Pagination
                    currentPage={paginated.currentPage}
                    totalPages={paginated.totalPages}
                    startItem={paginated.startItem}
                    endItem={paginated.endItem}
                    totalItems={paginated.totalItems}
                    hasPrevious={paginated.hasPrevious}
                    hasNext={paginated.hasNext}
                    onPageChange={handlePageChange}
                  />
                </>
              ) : (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-6 py-12 text-center">
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {hasActiveFilters
                      ? 'No jobs match your filters. Try changing them.'
                      : 'No jobs found'}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                    {hasActiveFilters
                      ? 'Clear or adjust your search query, location, category, or sector filters to see available openings.'
                      : 'No job openings are currently available in the database.'}
                  </p>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="mt-5 inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      Reset filters
                    </button>
                  )}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <JobDetailsModal
        job={selectedJob}
        isSaved={selectedJob ? savedIds.has(selectedJob.id) : false}
        onToggleSave={handleToggleSave}
        onClose={() => setSelectedJob(null)}
      />
    </div>
  );
}
