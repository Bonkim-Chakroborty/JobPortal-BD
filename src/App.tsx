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
import { AboutPage } from './components/AboutPage';
import { Footer } from './components/Footer';
import { fetchJobsFromSupabase } from './services/supabaseJobs';
import type { Job, JobFilterType, PageView } from './types/job';
import {
  filterAndSortJobs,
  getJobCountsByType,
  JOBS_PER_PAGE,
  paginateItems,
} from './utils/jobFilters';

/**
 * JobPortal BD — Single-Page Application (Supabase-Backed)
 * --------------------------------------------------------
 * Fetches live job records from the Supabase `jobs` table on page load,
 * ordered by `posted_date` descending (newest first), with 20 jobs per page,
 * a Job Details modal, and Home / About views.
 *
 * Scraper Integration Notes:
 * When the external scraper inserts new rows into the Supabase `jobs` table
 * (`id, title, company, type, location, source, apply_link, posted_date, description`),
 * they are automatically loaded on page load, paginated at 20 per page,
 * and searchable/filterable client-side.
 */
export default function App() {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedType, setSelectedType] = useState<JobFilterType>('All');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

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

  // Derive category counts, filtered + sorted list, and 20-item page slice
  const countsByType = useMemo(() => getJobCountsByType(jobs), [jobs]);
  const visibleJobs = useMemo(
    () => filterAndSortJobs(jobs, searchQuery, selectedType),
    [jobs, searchQuery, selectedType]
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

  const handleNavigate = (page: PageView) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFindJobs = () => {
    setActivePage('home');
    window.setTimeout(() => {
      searchInputRef.current?.focus();
      searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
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
    setCurrentPage(1);
  };

  const hasActiveFilters = searchQuery.trim().length > 0 || selectedType !== 'All';

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        onFindJobs={handleFindJobs}
      />

      <main className="flex-1">
        {activePage === 'about' ? (
          <AboutPage onBrowseJobs={() => handleNavigate('home')} />
        ) : (
          <>
            <SearchFilterBar
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              selectedType={selectedType}
              onTypeChange={handleTypeChange}
              searchInputRef={searchInputRef}
            />

            {/* Job Listings Container */}
            <section
              id="jobs-section"
              aria-label="Job listings"
              className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10"
            >
              {/* List Summary Row */}
              {!isLoading && !errorMessage && (
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <p className="text-sm text-slate-600">
                    Showing{' '}
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      {paginated.totalItems === 0
                        ? 0
                        : `${paginated.startItem}–${paginated.endItem}`}
                    </span>{' '}
                    of{' '}
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      {countsByType.All}
                    </span>{' '}
                    {countsByType.All === 1 ? 'job' : 'jobs'}
                    {selectedType !== 'All' ? ` in ${selectedType}` : ''}
                  </p>
                  <p className="text-xs text-slate-500">
                    Sorted by posted date: newest first
                  </p>
                </div>
              )}

              {/* Loading, Error, Populated, or Empty State */}
              {isLoading ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="bg-white border border-slate-200 rounded-xl px-6 py-14 flex flex-col items-center justify-center text-center"
                >
                  <Loader2
                    className="w-7 h-7 text-blue-600 animate-spin"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm font-medium text-slate-700">
                    Loading jobs...
                  </p>
                </div>
              ) : errorMessage ? (
                <div
                  role="alert"
                  className="bg-white border border-slate-200 rounded-xl px-6 py-12 text-center"
                >
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Could not load job listings
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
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
                        onSelectJob={setSelectedJob}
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
                <div className="bg-white border border-slate-200 rounded-xl px-6 py-12 text-center">
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    No jobs found
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
                    {hasActiveFilters
                      ? 'No jobs match your current search or category filter.'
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
        onClose={() => setSelectedJob(null)}
      />
    </div>
  );
}
