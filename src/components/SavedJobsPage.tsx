import type { Job } from '../types/job';
import { JobCard } from './JobCard';

interface SavedJobsPageProps {
  savedJobs: Job[];
  onSelectJob: (job: Job) => void;
  onToggleSave: (job: Job) => void;
  onBrowseJobs: () => void;
}

/**
 * Dedicated view showing jobs bookmarked by the user in Local Storage.
 */
export function SavedJobsPage({
  savedJobs,
  onSelectJob,
  onToggleSave,
  onBrowseJobs,
}: SavedJobsPageProps) {
  return (
    <div>
      {/* Hero Band */}
      <section className="bg-gradient-to-b from-blue-50 via-blue-50/40 to-slate-50 dark:from-slate-900 dark:via-slate-900/70 dark:to-slate-950 border-b border-slate-200/80 dark:border-slate-800 transition-colors">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-11">
          <div className="max-w-3xl">
            <h1
              className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Saved Jobs
            </h1>
            <p className="mt-2.5 md:mt-3 text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              Your bookmarked opportunities are saved locally in this browser so you can review
              circulars and apply anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Saved Job Cards List */}
      <section
        aria-label="Saved job listings"
        className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-10"
      >
        {savedJobs.length > 0 ? (
          <>
            <div className="flex items-center justify-between gap-3 mb-5">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Showing{' '}
                <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                  {savedJobs.length}
                </span>{' '}
                saved {savedJobs.length === 1 ? 'job' : 'jobs'}
              </p>
            </div>

            <div className="space-y-4">
              {savedJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  isSaved
                  onSelectJob={onSelectJob}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-6 py-12 text-center">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              No saved jobs yet
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
              Click the heart icon on any job card to bookmark it for quick access later.
            </p>
            <button
              type="button"
              onClick={onBrowseJobs}
              className="mt-5 inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Browse Jobs
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
