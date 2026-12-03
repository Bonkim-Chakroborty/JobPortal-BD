import { ArrowRight, Heart } from 'lucide-react';
import type { Job } from '../types/job';
import { formatPostedDate } from '../utils/jobFilters';

interface JobCardProps {
  job: Job;
  isSaved: boolean;
  onSelectJob: (job: Job) => void;
  onToggleSave: (job: Job) => void;
}

/**
 * Enhanced job listing card with employment type tag, optional salary/deadline,
 * soft elevation, dark mode styling, and Heart bookmark toggle.
 */
export function JobCard({ job, isSaved, onSelectJob, onToggleSave }: JobCardProps) {
  const isGovernment = job.type === 'Government';

  return (
    <article
      data-testid="job-card"
      className="relative group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
        <div className="min-w-0 flex-1 space-y-2">
          {/* Top metadata row: employment type badge + unboxed sector, category, source, posted date */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs leading-normal">
            <span className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 border border-blue-200/70 dark:border-blue-800/60 whitespace-nowrap">
              {job.employmentType}
            </span>

            <span
              className={
                isGovernment
                  ? 'font-semibold text-blue-700 dark:text-blue-400'
                  : 'font-semibold text-slate-700 dark:text-slate-300'
              }
            >
              {job.type}
            </span>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-600 dark:text-slate-400">{job.category}</span>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-600 dark:text-slate-400">Source: {job.source}</span>
            <span className="hidden sm:inline text-slate-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <time
              dateTime={job.postedDate}
              className="basis-full sm:basis-auto font-mono tabular-nums text-slate-500 dark:text-slate-400"
            >
              Posted {formatPostedDate(job.postedDate)}
            </time>
          </div>

          {/* Primary Job Title (stretched native button so clicking card opens Job Details) */}
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors leading-snug">
            <button
              type="button"
              onClick={() => onSelectJob(job)}
              className="text-left cursor-pointer after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded"
            >
              {job.title}
            </button>
          </h2>

          {/* Company & Location */}
          <p className="text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
            <span>{job.company}</span>
            <span className="text-slate-300 dark:text-slate-700 mx-2" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-500 dark:text-slate-400 font-normal">
              {job.location}
            </span>
          </p>

          {/* Optional Salary & Application Deadline */}
          {(job.salary || job.deadline) && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs text-slate-600 dark:text-slate-400">
              {job.salary && (
                <span className="font-mono tabular-nums">
                  Salary: <strong className="font-semibold text-slate-800 dark:text-slate-200">{job.salary}</strong>
                </span>
              )}
              {job.deadline && (
                <span className="font-mono tabular-nums">
                  Deadline: <strong className="font-semibold text-slate-800 dark:text-slate-200">{formatPostedDate(job.deadline)}</strong>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Right Actions: Save Heart Button + View Details Indicator */}
        <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0 pt-1 sm:pt-0">
          <button
            type="button"
            aria-label={isSaved ? `Remove ${job.title} from saved jobs` : `Save ${job.title}`}
            aria-pressed={isSaved}
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(job);
            }}
            className={`relative z-10 w-11 h-11 inline-flex items-center justify-center rounded-lg border transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              isSaved
                ? 'border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-950'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-400 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-200 dark:hover:border-rose-800'
            }`}
          >
            <Heart
              className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
          </button>

          <span className="pointer-events-none flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 group-hover:bg-blue-600 dark:group-hover:bg-blue-600 group-hover:text-white text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap">
            <span>View Details</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}
