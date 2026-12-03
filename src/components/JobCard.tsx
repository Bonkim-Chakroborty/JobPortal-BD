import { ArrowRight, ExternalLink, Heart } from 'lucide-react';
import type { Job } from '../types/job';
import { formatPostedDate } from '../utils/jobFilters';

interface JobCardProps {
  job: Job;
  isSaved: boolean;
  onSelectJob: (job: Job) => void;
  onToggleSave: (job: Job) => void;
}

/**
 * Mobile-responsive job listing card with employment type tag, optional salary/deadline,
 * accessible 44px+ Heart bookmark & Apply Now touch targets, and card click for Job Details.
 */
export function JobCard({ job, isSaved, onSelectJob, onToggleSave }: JobCardProps) {
  return (
    <article
      data-testid="job-card"
      className="relative group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 md:p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6">
        <div className="min-w-0 flex-1 space-y-2">
          {/* Top metadata row: employment type badge + unboxed category, source, posted date */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-normal">
            <span className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 border border-blue-200/70 dark:border-blue-800/60 whitespace-nowrap">
              {job.employmentType}
            </span>

            {job.type === 'Non-Government' && (
              <>
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Non-Government
                </span>
                <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                  ·
                </span>
              </>
            )}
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
          <h2 className="font-display text-base md:text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors leading-snug break-words">
            <button
              type="button"
              onClick={() => onSelectJob(job)}
              className="text-left cursor-pointer after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded"
            >
              {job.title}
            </button>
          </h2>

          {/* Company & Location */}
          <p className="text-sm md:text-base text-slate-700 dark:text-slate-300 font-medium leading-relaxed break-words">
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
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs md:text-sm text-slate-600 dark:text-slate-400">
              {job.salary && (
                <span className="font-mono tabular-nums break-words">
                  Salary:{' '}
                  <strong className="font-semibold text-slate-800 dark:text-slate-200">
                    {job.salary}
                  </strong>
                </span>
              )}
              {job.deadline && (
                <span className="font-mono tabular-nums">
                  Deadline:{' '}
                  <strong className="font-semibold text-slate-800 dark:text-slate-200">
                    {formatPostedDate(job.deadline)}
                  </strong>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Right / Mobile-Stacked Actions: Heart Bookmark + Details Cue + Apply Now CTA */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full md:w-auto shrink-0 pt-1 md:pt-0">
          <button
            type="button"
            aria-label={isSaved ? `Remove ${job.title} from saved jobs` : `Save ${job.title}`}
            aria-pressed={isSaved}
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(job);
            }}
            className={`relative z-10 w-11 h-11 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              isSaved
                ? 'border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-950'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-200 dark:hover:border-rose-800'
            }`}
          >
            <Heart
              className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
          </button>

          <span className="pointer-events-none flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[44px] bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 group-hover:border-blue-300 dark:group-hover:border-blue-600 group-hover:text-blue-700 dark:group-hover:text-blue-400 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap">
            <span>Details</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </span>

          <a
            href={job.applyLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span>Apply Now</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
