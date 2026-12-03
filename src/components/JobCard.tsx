import { ArrowRight } from 'lucide-react';
import type { Job } from '../types/job';
import { formatPostedDate } from '../utils/jobFilters';

interface JobCardProps {
  job: Job;
  onSelectJob: (job: Job) => void;
}

/**
 * Clean single-elevation job listing card.
 * Clicking the job title or View Details opens the Job Details modal.
 */
export function JobCard({ job, onSelectJob }: JobCardProps) {
  const isGovernment = job.type === 'Government';

  return (
    <article
      data-testid="job-card"
      className="relative group bg-white border border-slate-200 rounded-xl p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
        <div className="min-w-0 flex-1 space-y-2">
          {/* Unboxed metadata row: job type, source, posted date */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs leading-normal">
            <span
              className={
                isGovernment
                  ? 'font-semibold text-blue-700'
                  : 'font-semibold text-slate-700'
              }
            >
              {job.type}
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-600">Source: {job.source}</span>
            <span className="hidden sm:inline text-slate-300" aria-hidden="true">
              ·
            </span>
            <time
              dateTime={job.postedDate}
              className="basis-full sm:basis-auto font-mono tabular-nums text-slate-500"
            >
              Posted {formatPostedDate(job.postedDate)}
            </time>
          </div>

          {/* Primary Job Title (stretched native button so clicking anywhere on the card opens Job Details) */}
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
            <button
              type="button"
              onClick={() => onSelectJob(job)}
              className="text-left cursor-pointer after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded"
            >
              {job.title}
            </button>
          </h2>

          {/* Company & Location */}
          <p className="text-sm text-slate-700 font-medium leading-relaxed">
            <span>{job.company}</span>
            <span className="text-slate-300 mx-2" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-500 font-normal">{job.location}</span>
          </p>
        </div>

        {/* Visual View Details Indicator */}
        <div className="shrink-0 pt-1 sm:pt-0 pointer-events-none">
          <span className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap">
            <span>View Details</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}
