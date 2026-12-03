import { useEffect } from 'react';
import { ExternalLink, Heart, X } from 'lucide-react';
import type { Job } from '../types/job';
import { formatPostedDate, hasAvailableJobDescription } from '../utils/jobFilters';

interface JobDetailsModalProps {
  job: Job | null;
  isSaved: boolean;
  onToggleSave: (job: Job) => void;
  onClose: () => void;
}

/**
 * Responsive Job Details modal: full-screen on mobile for comfortable reading,
 * centered max-w-3xl dialog on tablet/desktop.
 */
export function JobDetailsModal({
  job,
  isSaved,
  onToggleSave,
  onClose,
}: JobDetailsModalProps) {
  useEffect(() => {
    if (!job) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [job, onClose]);

  if (!job) return null;

  const showDescription = hasAvailableJobDescription(job.description);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-6 bg-slate-900/55 dark:bg-black/70 backdrop-blur-[2px]"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="job-details-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full h-full md:h-auto md:max-w-3xl md:max-h-[90vh] bg-white dark:bg-slate-900 md:border md:border-slate-200 md:dark:border-slate-800 rounded-none md:rounded-xl shadow-xl overflow-hidden flex flex-col"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 px-4 py-4 md:px-6 md:py-5 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 border border-blue-200/70 dark:border-blue-800/60">
                {job.employmentType}
              </span>
              {job.type === 'Non-Government' && (
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Non-Government
                </span>
              )}
            </div>
            <h2
              id="job-details-title"
              className="mt-2 font-display text-lg md:text-2xl font-bold text-slate-900 dark:text-slate-100 leading-snug break-words"
            >
              {job.title}
            </h2>
            <p className="mt-1 text-sm md:text-base font-medium text-slate-700 dark:text-slate-300 break-words">
              {job.company}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close job details"
            className="w-11 h-11 min-w-[44px] min-h-[44px] -mr-1 -mt-1 flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 px-4 py-4 md:px-6 md:py-5 overflow-y-auto space-y-5 md:space-y-6">
          {/* Structured Metadata Grid */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-5 border-b border-slate-200 dark:border-slate-800 text-sm">
            <div>
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Company</dt>
              <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100 break-words">
                {job.company}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Location</dt>
              <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100 break-words">
                {job.location}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Category</dt>
              <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                {job.category}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Source</dt>
              <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                {job.source}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Posted Date</dt>
              <dd className="mt-0.5 font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {formatPostedDate(job.postedDate)}
              </dd>
            </div>
            {job.salary && (
              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Salary</dt>
                <dd className="mt-0.5 font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100 break-words">
                  {job.salary}
                </dd>
              </div>
            )}
            {job.deadline && (
              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Application Deadline
                </dt>
                <dd className="mt-0.5 font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100">
                  {formatPostedDate(job.deadline)}
                </dd>
              </div>
            )}
          </dl>

          {/* Description Section */}
          <div>
            <h3 className="font-display text-sm md:text-base font-bold text-slate-900 dark:text-slate-100">
              Job Description
            </h3>
            {showDescription ? (
              <p className="mt-2 text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap break-words">
                {job.description}
              </p>
            ) : (
              <p className="mt-2 text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                Description not available.
              </p>
            )}
          </div>
        </div>

        {/* Modal Footer with Save Toggle & Prominent Apply Now CTA */}
        <div className="px-4 py-3.5 md:px-6 md:py-4 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-2.5 md:gap-3 shrink-0">
          <div className="flex items-center gap-2.5 w-full md:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 md:flex-initial px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              Close
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(job)}
              aria-pressed={isSaved}
              className={`flex-1 md:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                isSaved
                  ? 'border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400'
                  : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-rose-300'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          <a
            href={job.applyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span>Apply Now</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
