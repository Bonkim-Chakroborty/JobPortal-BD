interface AboutPageProps {
  onBrowseJobs: () => void;
}

/**
 * About page explaining JobPortal BD's aggregation mission across LinkedIn, BDJobs,
 * and official career sources.
 */
export function AboutPage({ onBrowseJobs }: AboutPageProps) {
  return (
    <div>
      {/* Page Hero Band */}
      <section className="bg-gradient-to-b from-blue-50 via-blue-50/40 to-slate-50 dark:from-slate-900 dark:via-slate-900/70 dark:to-slate-950 border-b border-slate-200/80 dark:border-slate-800 transition-colors">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 md:py-12">
          <div className="max-w-3xl">
            <h1
              className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              About JobPortal BD
            </h1>
            <p className="mt-2.5 md:mt-3 text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              Making job discovery across Bangladesh simpler, faster, and accessible in one place.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-12 space-y-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 md:p-8 space-y-4">
          <h2 className="font-display text-lg md:text-xl font-bold text-slate-900 dark:text-slate-100">
            One portal for verified opportunities
          </h2>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            JobPortal BD is an independent job portal that aggregates Non-Government and
            private-sector job openings from <strong className="text-slate-900 dark:text-white">LinkedIn</strong>,{' '}
            <strong className="text-slate-900 dark:text-white">BDJobs</strong>, and trusted company career
            websites so job seekers can find relevant roles easily without browsing dozens of
            separate pages.
          </p>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Every listing includes the organization name, location, original source, and posted
            date sorted newest first, and links directly to the official portal where you can
            submit your application.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Multi-Source Aggregation
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Collects circulars across LinkedIn, BDJobs, and verified corporate career pages.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Newest Circulars First
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Listings are ordered chronologically by posted date or deadline with instant search
              and category filters.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Direct Employer Links
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Open full details for any job and apply directly on the source website with zero
              intermediary forms.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onBrowseJobs}
            className="inline-flex items-center justify-center px-6 py-2.5 min-h-[44px] bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Browse Latest Jobs
          </button>
        </div>
      </section>
    </div>
  );
}
