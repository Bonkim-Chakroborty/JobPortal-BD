/**
 * Core job domain types for JobPortal BD.
 * Kept aligned with the Supabase `jobs` table schema
 * (`id, title, company, type, location, source, apply_link, posted_date, description`).
 */

export type JobType = 'Government' | 'Non-Government';

export type JobSource = 'Facebook' | 'Website' | 'LinkedIn' | 'BDJobs' | string;

export type JobFilterType = 'All' | JobType;

export type PageView = 'home' | 'about';

export interface Job {
  id: number;
  title: string;
  company: string;
  type: JobType;
  location: string;
  source: JobSource;
  applyLink: string;
  /** ISO date string (YYYY-MM-DD) for reliable chronological sorting */
  postedDate: string;
  /** Optional short job description or circular summary */
  description?: string;
}
