import type { Job } from '../types/job';
import { mapSupabaseRowsToJobs, type SupabaseJobRow } from '../utils/jobFilters';

/**
 * Supabase Client Configuration (loaded via CDN script in index.html)
 * -------------------------------------------------------------------
 * Table: `jobs`
 * Columns expected by the portal & scraper:
 *   - id (int8 / primary key)
 *   - title (text)
 *   - company (text)
 *   - type (text: 'Government' | 'Non-Government')
 *   - location (text)
 *   - source (text: 'Facebook' | 'Website')
 *   - apply_link (text: external application URL)
 *   - posted_date (date / YYYY-MM-DD)
 *   - description (text, nullable: full or short job description)
 *   - category (text, nullable: e.g. 'IT', 'Bank', 'Marketing', 'Engineering')
 *   - employment_type (text, nullable: e.g. 'Full-time', 'Remote', 'Part-time')
 *   - salary (text, nullable: salary range or scale)
 *   - deadline (date / text, nullable: application deadline)
 *
 * Scraper Integration Note:
 * Your external scraper should INSERT / UPSERT rows directly into the
 * Supabase `jobs` table using these column names.
 * The frontend automatically fetches and displays newly scraped rows on load.
 */

interface SupabaseQueryResult<T> {
  data: T[] | null;
  error: { message: string } | null;
}

interface SupabaseTableQuery<T> extends PromiseLike<SupabaseQueryResult<T>> {
  select: (columns: string) => SupabaseTableQuery<T>;
  order: (column: string, options?: { ascending?: boolean }) => SupabaseTableQuery<T>;
}

interface SupabaseClient {
  from: <T = SupabaseJobRow>(table: string) => SupabaseTableQuery<T>;
}

declare global {
  interface Window {
    supabase?: {
      createClient: (url: string, key: string) => SupabaseClient;
    };
  }
}

const SUPABASE_URL = 'https://xilgbswaqdulzxpslywu.supabase.co';
const SUPABASE_KEY = 'sb_publishable_9I4HXqHt4urEaR91SUE3-g_98BCWvFH';
const supabase =
  typeof window !== 'undefined' && window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;

/**
 * Fetches all jobs (including `description` and optional metadata columns)
 * from the Supabase `jobs` table, ordered by `posted_date` descending
 * and then `id` descending so jobs from all sources are mixed chronologically.
 */
export async function fetchJobsFromSupabase(): Promise<Job[]> {
  if (!supabase) {
    throw new Error('Supabase client is not loaded. Verify the CDN script in index.html.');
  }

  const { data, error } = await supabase
    .from<SupabaseJobRow>('jobs')
    .select('*')
    .order('posted_date', { ascending: false })
    .order('id', { ascending: false });

  if (error) {
    throw new Error(error.message || 'Failed to fetch jobs from Supabase.');
  }

  return mapSupabaseRowsToJobs(data);
}
