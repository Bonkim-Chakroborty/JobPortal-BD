import type { Job } from '../types/job';

/**
 * In-Memory Job Database
 * ----------------------
 * Sample array of 6 job entries for initial rendering and local filtering.
 * Notice the dates are intentionally unsorted in this array; the UI sorts them
 * dynamically so the newest job always appears at the top.
 *
 * Future Database Integration Guide:
 * ----------------------------------
 * Replace this static array with an async service function, for example:
 *
 *   export async function fetchJobs(): Promise<Job[]> {
 *     const response = await fetch('/api/jobs');
 *     if (!response.ok) throw new Error('Failed to load jobs');
 *     return response.json();
 *   }
 */
export const JOBS_DATABASE: Job[] = [
  {
    id: 1,
    title: 'Assistant Software Engineer',
    company: 'bKash Limited',
    type: 'Non-Government',
    location: 'Dhaka, Bangladesh',
    source: 'Website',
    applyLink: 'https://www.bkash.com/en/about/career',
    postedDate: '2026-12-01',
  },
  {
    id: 2,
    title: 'Assistant Programmer (9th Grade)',
    company: 'Bangladesh Public Service Commission (BPSC)',
    type: 'Government',
    location: 'Dhaka, Bangladesh',
    source: 'Website',
    applyLink: 'https://bpsc.gov.bd/',
    postedDate: '2026-11-28',
  },
  {
    id: 3,
    title: 'Junior Officer – Branch Operations',
    company: 'BRAC Bank PLC',
    type: 'Non-Government',
    location: 'Chattogram, Bangladesh',
    source: 'Facebook',
    applyLink: 'https://www.bracbank.com/en/career',
    postedDate: '2026-11-25',
  },
  {
    id: 4,
    title: 'Sub-Assistant Engineer (Civil)',
    company: 'Local Government Engineering Department (LGED)',
    type: 'Government',
    location: 'Rajshahi, Bangladesh',
    source: 'Website',
    applyLink: 'https://lged.gov.bd/',
    postedDate: '2026-12-02',
  },
  {
    id: 5,
    title: 'Digital Marketing Executive',
    company: 'Pathao Limited',
    type: 'Non-Government',
    location: 'Dhaka (Hybrid)',
    source: 'Facebook',
    applyLink: 'https://pathao.com/careers/',
    postedDate: '2026-11-20',
  },
  {
    id: 6,
    title: 'Senior Officer (General)',
    company: 'Bangladesh Bank',
    type: 'Government',
    location: 'Nationwide, Bangladesh',
    source: 'Facebook',
    applyLink: 'https://erecruitment.bb.org.bd/',
    postedDate: '2026-11-30',
  },
];
