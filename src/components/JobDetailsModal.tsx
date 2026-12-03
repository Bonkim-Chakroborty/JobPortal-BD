import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { Job } from '../types/job';
import { formatPostedDate, hasAvailableJobDescription } from '../utils/jobFilters';

interface JobDetailsModalProps {
  job: Job | null;
  onClose: () => void;
}

/**
 * Accessible Job Details modal displaying full metadata, short description,
 * and a prominent Apply Now link at the bottom.
 */
export function JobDetailsModal({ job, onClose }: JobDetailsModalProps) {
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

  const isGovernment = job.type === 'Government';
  const showDescription = hasAvailableJobDescription(job.description);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="job-details-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200">
          <div className="min-w-0">
            <p
              className={`text-xs font-semibold ${
                isGovernment ? 'text-blue-700' : 'text-slate-600'
              }`}
            >
              {job.type}
            </p>
            <h2
              id="job-details-title"
              className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug"
            >
              {job.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-700">
              {job.company}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close job details"
            className="w-10 h-10 -mr-2 -mt-1 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="px-6 py-5 overflow-y-auto space-y-6">
          {/* Structured Metadata Grid */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-5 border-b border-slate-200 text-sm">
            <div>
              <dt className="text-xs font-medium text-slate-500">Company</dt>
              <dd className="mt-0.5 font-medium text-slate-900">{job.company}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Location</dt>
              <dd className="mt-0.5 font-medium text-slate-900">{job.location}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Job Type</dt>
              <dd className="mt-0.5 font-medium text-slate-900">{job.type}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Source</dt>
              <dd className="mt-0.5 font-medium text-slate-900">{job.source}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Posted Date</dt>
              <dd className="mt-0.5 font-mono tabular-nums text-slate-900">
                {formatPostedDate(job.postedDate)}
              </dd>
            </div>
          </dl>

          {/* Description Section */}
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900">
              Job Description
            </h3>
            {showDescription ? (
              <p className="mt-2 text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                {job.description}
              </p>
            ) : (
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                Description not available.
              </p>
            )}
          </div>
        </div>

        {/* Modal Footer with Prominent Apply Now CTA */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            Close
          </button>

          <a
            href={job.applyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span>Apply Now</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
