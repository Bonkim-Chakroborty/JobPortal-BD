import type { Job, JobFilterType } from '../types/job';

/**
 * Parses a YYYY-MM-DD date string safely into a UTC epoch timestamp
 * so sorting behaves consistently across all browser timezones.
 */
export function parsePostedTimestamp(postedDate: string): number {
  const timestamp = Date.parse(`${postedDate}T00:00:00Z`);
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

/**
 * Returns a new array of jobs sorted by `postedDate` descending
 * (newest first at the top, oldest last at the bottom).
 * Uses `id` descending as a deterministic tie-breaker when dates match.
 */
export function sortJobsByNewest(jobs: readonly Job[]): Job[] {
  return [...jobs].sort((a, b) => {
    const dateDiff = parsePostedTimestamp(b.postedDate) - parsePostedTimestamp(a.postedDate);
    if (dateDiff !== 0) return dateDiff;
    return b.id - a.id;
  });
}

/**
 * Filters jobs by job type ("All" | "Government" | "Non-Government")
 * and by search query matching either `title` or `company` (case-insensitive),
 * then guarantees newest-first chronological sorting.
 */
export function filterAndSortJobs(
  jobs: readonly Job[],
  searchQuery: string,
  selectedType: JobFilterType
): Job[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = jobs.filter((job) => {
    const matchesType = selectedType === 'All' || job.type === selectedType;
    if (!matchesType) return false;

    if (!normalizedQuery) return true;

    return (
      job.title.toLowerCase().includes(normalizedQuery) ||
      job.company.toLowerCase().includes(normalizedQuery)
    );
  });

  return sortJobsByNewest(filtered);
}

/**
 * Counts totals for each filter button so users can see available openings
 * across All, Government, and Non-Government categories.
 */
export function getJobCountsByType(jobs: readonly Job[]): Record<JobFilterType, number> {
  let government = 0;
  let nonGovernment = 0;

  for (const job of jobs) {
    if (job.type === 'Government') {
      government += 1;
    } else if (job.type === 'Non-Government') {
      nonGovernment += 1;
    }
  }

  return {
    All: jobs.length,
    Government: government,
    'Non-Government': nonGovernment,
  };
}

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

/**
 * Formats an ISO date string (YYYY-MM-DD) into a readable label (e.g., "Dec 2, 2026").
 * Uses UTC components to prevent off-by-one timezone shifts.
 */
export function formatPostedDate(postedDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(postedDate.trim());
  if (!match) return postedDate;

  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);

  if (monthIndex < 0 || monthIndex > 11 || day < 1 || day > 31) {
    return postedDate;
  }

  return `${MONTH_NAMES[monthIndex]} ${day}, ${year}`;
}

/**
 * Raw row shape stored in the Supabase `jobs` table.
 * Supports snake_case DB columns (`apply_link`, `posted_date`) as well as camelCase fallbacks.
 */
export interface SupabaseJobRow {
  id: number | string;
  title?: string | null;
  company?: string | null;
  type?: string | null;
  location?: string | null;
  source?: string | null;
  apply_link?: string | null;
  applyLink?: string | null;
  posted_date?: string | null;
  postedDate?: string | null;
  description?: string | null;
  short_description?: string | null;
  summary?: string | null;
}

/**
 * Normalizes a Supabase `jobs` row into the UI `Job` interface.
 * Extracts YYYY-MM-DD when `posted_date` includes a timestamp suffix.
 */
export function mapSupabaseRowToJob(row: SupabaseJobRow): Job {
  const rawDate = (row.posted_date ?? row.postedDate ?? '').trim();
  const isoDateMatch = /^(\d{4}-\d{2}-\d{2})/.exec(rawDate);
  const normalizedDate = isoDateMatch ? isoDateMatch[1] : rawDate;

  const normalizedType =
    row.type?.trim().toLowerCase() === 'government' ? 'Government' : 'Non-Government';

  const rawSource = (row.source ?? '').trim();
  const normalizedSource =
    rawSource.toLowerCase() === 'facebook'
      ? 'Facebook'
      : rawSource.toLowerCase() === 'website'
        ? 'Website'
        : rawSource || 'Website';

  const rawDescription = (
    row.description ??
    row.short_description ??
    row.summary ??
    ''
  ).trim();

  return {
    id: Number(row.id) || 0,
    title: (row.title ?? 'Untitled Position').trim(),
    company: (row.company ?? 'Unknown Organization').trim(),
    type: normalizedType,
    location: (row.location ?? 'Bangladesh').trim(),
    source: normalizedSource,
    applyLink: (row.apply_link ?? row.applyLink ?? '#').trim() || '#',
    postedDate: normalizedDate,
    ...(rawDescription ? { description: rawDescription } : {}),
  };
}

/**
 * Maps an array of Supabase `jobs` rows and guarantees newest-first chronological sorting.
 */
export function mapSupabaseRowsToJobs(rows: readonly SupabaseJobRow[] | null | undefined): Job[] {
  if (!Array.isArray(rows) || rows.length === 0) {
    return [];
  }
  return sortJobsByNewest(rows.map(mapSupabaseRowToJob));
}

export const JOBS_PER_PAGE = 20;

export interface PaginatedResult<T> {
  items: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  startItem: number;
  endItem: number;
  hasPrevious: boolean;
  hasNext: boolean;
}

/**
 * Splits an array of items into fixed-size pages (default 20 items per page).
 * Safely clamps `requestedPage` into `[1, totalPages]`.
 */
export function paginateItems<T>(
  items: readonly T[],
  requestedPage: number,
  pageSize: number = JOBS_PER_PAGE
): PaginatedResult<T> {
  const safePageSize = Math.max(1, Math.floor(pageSize));
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const currentPage = Math.min(Math.max(1, Math.floor(requestedPage)), totalPages);

  if (totalItems === 0) {
    return {
      items: [],
      currentPage: 1,
      totalPages: 1,
      totalItems: 0,
      startItem: 0,
      endItem: 0,
      hasPrevious: false,
      hasNext: false,
    };
  }

  const startIndex = (currentPage - 1) * safePageSize;
  const sliced = items.slice(startIndex, startIndex + safePageSize);

  return {
    items: sliced,
    currentPage,
    totalPages,
    totalItems,
    startItem: startIndex + 1,
    endItem: startIndex + sliced.length,
    hasPrevious: currentPage > 1,
    hasNext: currentPage < totalPages,
  };
}

/**
 * Checks whether a job description has real content rather than being empty
 * or containing the legacy default placeholder text.
 */
export function hasAvailableJobDescription(description?: string | null): boolean {
  const trimmed = (description ?? '').trim();
  if (!trimmed) return false;
  if (trimmed.toLowerCase().includes('no additional summary was provided')) {
    return false;
  }
  return true;
}
