import type { EmploymentType, Job, JobFilterType, SortOption } from '../types/job';

/**
 * Parses a YYYY-MM-DD date string safely into a UTC epoch timestamp
 * so sorting behaves consistently across all browser timezones.
 */
export function parsePostedTimestamp(postedDate: string): number {
  const timestamp = Date.parse(`${postedDate}T00:00:00Z`);
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

/**
 * Parses an ISO timestamp string (e.g. `created_at`) into epoch milliseconds.
 */
export function parseCreatedTimestamp(createdAt?: string): number {
  if (!createdAt) return 0;
  const timestamp = Date.parse(createdAt);
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

/**
 * Sorts jobs purely chronologically without grouping by source:
 * - 'newest': postedDate descending, then createdAt descending, then id descending
 * - 'oldest': postedDate ascending, then createdAt ascending, then id ascending
 * - 'deadline': earliest upcoming application deadline first; jobs without a deadline last
 */
export function sortJobs(jobs: readonly Job[], sortBy: SortOption = 'newest'): Job[] {
  return [...jobs].sort((a, b) => {
    if (sortBy === 'oldest') {
      const dateDiff = parsePostedTimestamp(a.postedDate) - parsePostedTimestamp(b.postedDate);
      if (dateDiff !== 0) return dateDiff;

      const createdDiff = parseCreatedTimestamp(a.createdAt) - parseCreatedTimestamp(b.createdAt);
      if (createdDiff !== 0) return createdDiff;

      return a.id - b.id;
    }

    if (sortBy === 'deadline') {
      const aDeadline = a.deadline ? parsePostedTimestamp(a.deadline) : 0;
      const bDeadline = b.deadline ? parsePostedTimestamp(b.deadline) : 0;

      if (aDeadline > 0 && bDeadline > 0) {
        const deadlineDiff = aDeadline - bDeadline;
        if (deadlineDiff !== 0) return deadlineDiff;
      } else if (aDeadline > 0 && bDeadline === 0) {
        return -1;
      } else if (aDeadline === 0 && bDeadline > 0) {
        return 1;
      }
    }

    // Default / tie-breaker: newest postedDate first, then createdAt descending, then id descending
    const dateDiff = parsePostedTimestamp(b.postedDate) - parsePostedTimestamp(a.postedDate);
    if (dateDiff !== 0) return dateDiff;

    const createdDiff = parseCreatedTimestamp(b.createdAt) - parseCreatedTimestamp(a.createdAt);
    if (createdDiff !== 0) return createdDiff;

    return b.id - a.id;
  });
}

/**
 * Backward-compatible alias for newest-first sorting.
 */
export function sortJobsByNewest(jobs: readonly Job[]): Job[] {
  return sortJobs(jobs, 'newest');
}

/**
 * Normalizes a location string into a concise filter label (e.g. "Dhaka, Bangladesh" -> "Dhaka").
 */
export function normalizeLocationLabel(location: string): string {
  const trimmed = location.trim();
  if (!trimmed) return 'Bangladesh';
  if (trimmed.toLowerCase().includes('remote')) return 'Remote';
  const base = trimmed.split(/[,(]/)[0]?.trim() || trimmed;
  return base;
}

const DEFAULT_LOCATIONS = ['Dhaka', 'Chattogram', 'Rajshahi', 'Sylhet', 'Khulna', 'Remote'];
const DEFAULT_CATEGORIES = ['IT', 'Engineering', 'Bank', 'Marketing'];

/**
 * Builds deduplicated Location dropdown options from defaults and fetched jobs.
 */
export function getLocationOptions(jobs: readonly Job[]): string[] {
  const seen = new Set<string>(DEFAULT_LOCATIONS);
  for (const job of jobs) {
    const label = normalizeLocationLabel(job.location);
    if (label) seen.add(label);
  }
  return Array.from(seen);
}

/**
 * Builds deduplicated Category dropdown options from defaults and fetched jobs.
 */
export function getCategoryOptions(jobs: readonly Job[]): string[] {
  const seen = new Set<string>(DEFAULT_CATEGORIES);
  for (const job of jobs) {
    if (job.category.trim()) seen.add(job.category.trim());
  }
  return Array.from(seen);
}

/**
 * Filters jobs by type ("All" | "Non-Government"), search query (title or company),
 * location, and category, then applies the selected sort order.
 */
export function filterAndSortJobs(
  jobs: readonly Job[],
  searchQuery: string,
  selectedType: JobFilterType,
  selectedLocation: string = 'All',
  selectedCategory: string = 'All',
  sortBy: SortOption = 'newest'
): Job[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const normalizedLocation = selectedLocation.trim().toLowerCase();
  const normalizedCategory = selectedCategory.trim().toLowerCase();

  const filtered = jobs.filter((job) => {
    const matchesType = selectedType === 'All' || job.type === selectedType;
    if (!matchesType) return false;

    if (normalizedLocation && normalizedLocation !== 'all') {
      const jobLoc = job.location.toLowerCase();
      if (!jobLoc.includes(normalizedLocation)) return false;
    }

    if (normalizedCategory && normalizedCategory !== 'all') {
      if (job.category.trim().toLowerCase() !== normalizedCategory) return false;
    }

    if (!normalizedQuery) return true;

    return (
      job.title.toLowerCase().includes(normalizedQuery) ||
      job.company.toLowerCase().includes(normalizedQuery)
    );
  });

  return sortJobs(filtered, sortBy);
}

/**
 * Counts totals for each filter button ("All" and "Non-Government").
 */
export function getJobCountsByType(jobs: readonly Job[]): Record<JobFilterType, number> {
  let nonGovernment = 0;

  for (const job of jobs) {
    if (job.type === 'Non-Government') {
      nonGovernment += 1;
    }
  }

  return {
    All: jobs.length,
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
 * Supports snake_case DB columns as well as optional extended fields.
 */
export interface SupabaseJobRow {
  id: number | string;
  title?: string | null;
  company?: string | null;
  type?: string | null;
  employment_type?: string | null;
  employmentType?: string | null;
  work_type?: string | null;
  job_type?: string | null;
  category?: string | null;
  location?: string | null;
  source?: string | null;
  apply_link?: string | null;
  applyLink?: string | null;
  posted_date?: string | null;
  postedDate?: string | null;
  created_at?: string | null;
  createdAt?: string | null;
  description?: string | null;
  short_description?: string | null;
  summary?: string | null;
  salary?: string | null;
  salary_range?: string | null;
  deadline?: string | null;
  application_deadline?: string | null;
}

/**
 * Infers a clean category when the `category` column is absent in the row.
 */
export function inferJobCategory(
  title: string,
  company: string,
  explicitCategory?: string | null
): string {
  const direct = (explicitCategory ?? '').trim();
  if (direct) return direct;

  const combined = `${title} ${company}`.toLowerCase();
  if (/(software|developer|programmer|data|cyber|network|system|frontend|backend|\bit\b|\bqa\b)/.test(combined)) {
    return 'IT';
  }
  if (/(engineer|civil|mechanical|electrical|architect)/.test(combined)) {
    return 'Engineering';
  }
  if (/(bank|finance|credit|accounting|audit|treasury|branch operations|officer \(general\))/.test(combined)) {
    return 'Bank';
  }
  if (/(marketing|sales|seo|brand|social media|growth)/.test(combined)) {
    return 'Marketing';
  }
  return 'General';
}

/**
 * Infers employment type (Full-time, Remote, Part-time, etc.) from DB columns or title/location.
 */
export function inferEmploymentType(
  title: string,
  location: string,
  explicitValue?: string | null
): EmploymentType {
  const direct = (explicitValue ?? '').trim();
  if (
    direct &&
    direct.toLowerCase() !== 'government' &&
    direct.toLowerCase() !== 'non-government'
  ) {
    return direct;
  }

  const combined = `${title} ${location}`.toLowerCase();
  if (combined.includes('remote')) return 'Remote';
  if (combined.includes('part-time') || combined.includes('part time')) return 'Part-time';
  if (combined.includes('contract')) return 'Contract';
  if (combined.includes('intern')) return 'Internship';
  return 'Full-time';
}

function normalizeIsoDate(raw?: string | null): string | undefined {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) return undefined;
  const isoDateMatch = /^(\d{4}-\d{2}-\d{2})/.exec(trimmed);
  return isoDateMatch ? isoDateMatch[1] : trimmed;
}

/**
 * Normalizes a Supabase `jobs` row into the UI `Job` interface.
 */
export function mapSupabaseRowToJob(row: SupabaseJobRow): Job {
  const title = (row.title ?? 'Untitled Position').trim();
  const company = (row.company ?? 'Unknown Organization').trim();
  const location = (row.location ?? 'Bangladesh').trim();
  const postedDate = normalizeIsoDate(row.posted_date ?? row.postedDate) ?? '';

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

  const rawSalary = (row.salary ?? row.salary_range ?? '').trim();
  const normalizedDeadline = normalizeIsoDate(row.deadline ?? row.application_deadline);
  const rawCreatedAt = (row.created_at ?? row.createdAt ?? '').trim();

  return {
    id: Number(row.id) || 0,
    title,
    company,
    type: normalizedType,
    employmentType: inferEmploymentType(
      title,
      location,
      row.employment_type ?? row.employmentType ?? row.work_type ?? row.job_type
    ),
    category: inferJobCategory(title, company, row.category),
    location,
    source: normalizedSource,
    applyLink: (row.apply_link ?? row.applyLink ?? '#').trim() || '#',
    postedDate,
    ...(rawCreatedAt ? { createdAt: rawCreatedAt } : {}),
    ...(rawDescription ? { description: rawDescription } : {}),
    ...(rawSalary ? { salary: rawSalary } : {}),
    ...(normalizedDeadline ? { deadline: normalizedDeadline } : {}),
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

/**
 * Toggles a job inside a saved jobs list, keeping newest saved items first.
 */
export function toggleSavedJob(savedJobs: readonly Job[], job: Job): Job[] {
  const exists = savedJobs.some((item) => item.id === job.id);
  if (exists) {
    return savedJobs.filter((item) => item.id !== job.id);
  }
  return [job, ...savedJobs];
}
