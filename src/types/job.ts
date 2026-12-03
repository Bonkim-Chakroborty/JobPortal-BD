/**
 * Core job domain types for JobPortal BD.
 * Aligned with the Supabase `jobs` table schema while gracefully supporting
 * optional extended columns (`category`, `employment_type`, `salary`, `deadline`, `description`).
 */

export type JobType = 'Government' | 'Non-Government';

export type EmploymentType = 'Full-time' | 'Remote' | 'Part-time' | 'Contract' | string;

export type JobSource = 'Facebook' | 'Website' | 'LinkedIn' | 'BDJobs' | 'Google Jobs' | string;

export type JobFilterType = 'All' | 'Non-Government';

export type SortOption = 'newest' | 'oldest' | 'deadline';

export type PageView = 'home' | 'saved' | 'about';

export interface Job {
  id: number;
  title: string;
  company: string;
  type: JobType;
  employmentType: EmploymentType;
  category: string;
  location: string;
  source: JobSource;
  applyLink: string;
  /** ISO date string (YYYY-MM-DD) for reliable chronological sorting */
  postedDate: string;
  /** Optional ISO timestamp (created_at) used as secondary chronological tie-breaker */
  createdAt?: string;
  /** Optional short or full job description */
  description?: string;
  /** Optional salary display string (e.g. "BDT 45,000 - 60,000") */
  salary?: string;
  /** Optional ISO date string (YYYY-MM-DD) for application deadline */
  deadline?: string;
}
