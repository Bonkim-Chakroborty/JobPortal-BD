import test from 'node:test';
import assert from 'node:assert/strict';
import { JOBS_DATABASE } from '../data/jobs';
import {
  filterAndSortJobs,
  formatPostedDate,
  getCategoryOptions,
  getJobCountsByType,
  getLocationOptions,
  hasAvailableJobDescription,
  JOBS_PER_PAGE,
  mapSupabaseRowsToJobs,
  mapSupabaseRowToJob,
  paginateItems,
  sortJobs,
  sortJobsByNewest,
  toggleSavedJob,
} from './jobFilters';

test('sortJobs supports newest, oldest, and deadline sorting', () => {
  const newest = sortJobsByNewest(JOBS_DATABASE);
  assert.equal(newest[0]?.postedDate, '2026-12-02');
  assert.equal(newest[newest.length - 1]?.postedDate, '2026-11-20');

  const oldest = sortJobs(JOBS_DATABASE, 'oldest');
  assert.equal(oldest[0]?.postedDate, '2026-11-20');
  assert.equal(oldest[oldest.length - 1]?.postedDate, '2026-12-02');

  const byDeadline = sortJobs(JOBS_DATABASE, 'deadline');
  // Earliest deadline (2026-12-10) should appear first; job 5 (no deadline) should be last
  assert.equal(byDeadline[0]?.id, 6);
  assert.equal(byDeadline[byDeadline.length - 1]?.id, 5);
});

test('filterAndSortJobs filters by type, search, location, and category', () => {
  const nonGovJobs = filterAndSortJobs(JOBS_DATABASE, '', 'Non-Government');
  assert.equal(nonGovJobs.length, 3);
  assert.ok(nonGovJobs.every((job) => job.type === 'Non-Government'));

  const chattogramJobs = filterAndSortJobs(JOBS_DATABASE, '', 'All', 'Chattogram', 'All');
  assert.equal(chattogramJobs.length, 1);
  assert.equal(chattogramJobs[0]?.id, 3);

  const bankJobs = filterAndSortJobs(JOBS_DATABASE, '', 'All', 'All', 'Bank');
  assert.equal(bankJobs.length, 2);
  assert.ok(bankJobs.every((job) => job.category === 'Bank'));

  const remoteMarketing = filterAndSortJobs(JOBS_DATABASE, 'pathao', 'Non-Government', 'Remote', 'Marketing');
  assert.equal(remoteMarketing.length, 1);
  assert.equal(remoteMarketing[0]?.id, 5);
});

test('getLocationOptions and getCategoryOptions return deduplicated filter choices', () => {
  const locations = getLocationOptions(JOBS_DATABASE);
  assert.ok(locations.includes('Dhaka'));
  assert.ok(locations.includes('Chattogram'));
  assert.ok(locations.includes('Remote'));

  const categories = getCategoryOptions(JOBS_DATABASE);
  assert.ok(categories.includes('IT'));
  assert.ok(categories.includes('Bank'));
  assert.ok(categories.includes('Marketing'));
  assert.ok(categories.includes('Engineering'));
});

test('getJobCountsByType returns accurate counts for All and Non-Government', () => {
  const counts = getJobCountsByType(JOBS_DATABASE);
  assert.deepEqual(counts, {
    All: 6,
    'Non-Government': 3,
  });
});

test('formatPostedDate formats ISO YYYY-MM-DD strings accurately', () => {
  assert.equal(formatPostedDate('2026-12-02'), 'Dec 2, 2026');
  assert.equal(formatPostedDate('2026-11-20'), 'Nov 20, 2026');
  assert.equal(formatPostedDate('invalid-date'), 'invalid-date');
});

test('mapSupabaseRowToJob normalizes extended fields and infers category/employmentType', () => {
  const mapped = mapSupabaseRowToJob({
    id: 42,
    title: 'Assistant Director',
    company: 'Bangladesh Bank',
    type: 'government',
    employment_type: 'Full-time',
    category: 'Bank',
    location: 'Dhaka',
    source: 'facebook',
    apply_link: 'https://erecruitment.bb.org.bd/',
    posted_date: '2026-12-02T06:15:00+00:00',
    description: 'Full-time central banking role.',
    salary: 'BDT 50,000',
    deadline: '2026-12-30T23:59:00Z',
  });

  assert.deepEqual(mapped, {
    id: 42,
    title: 'Assistant Director',
    company: 'Bangladesh Bank',
    type: 'Government',
    employmentType: 'Full-time',
    category: 'Bank',
    location: 'Dhaka',
    source: 'Facebook',
    applyLink: 'https://erecruitment.bb.org.bd/',
    postedDate: '2026-12-02',
    description: 'Full-time central banking role.',
    salary: 'BDT 50,000',
    deadline: '2026-12-30',
  });

  const inferred = mapSupabaseRowToJob({
    id: 43,
    title: 'Senior Software Engineer',
    company: 'Tech Corp',
    type: 'Non-Government',
    location: 'Remote (Bangladesh)',
    source: 'LinkedIn',
    apply_link: 'https://linkedin.com/jobs/43',
    posted_date: '2026-12-01',
  });
  assert.equal(inferred.employmentType, 'Remote');
  assert.equal(inferred.category, 'IT');
  assert.equal(inferred.salary, undefined);
  assert.equal(inferred.deadline, undefined);
});

test('mapSupabaseRowsToJobs handles null/empty rows and sorts newest first', () => {
  assert.deepEqual(mapSupabaseRowsToJobs(null), []);
  assert.deepEqual(mapSupabaseRowsToJobs([]), []);

  const mapped = mapSupabaseRowsToJobs([
    {
      id: 1,
      title: 'Older Role',
      company: 'Org A',
      type: 'Non-Government',
      location: 'Dhaka',
      source: 'Website',
      apply_link: 'https://example.com/1',
      posted_date: '2026-11-20',
    },
    {
      id: 2,
      title: 'Newer Role',
      company: 'Org B',
      type: 'Government',
      location: 'Sylhet',
      source: 'Facebook',
      apply_link: 'https://example.com/2',
      posted_date: '2026-12-01',
    },
  ]);

  assert.equal(mapped.length, 2);
  assert.equal(mapped[0]?.id, 2);
  assert.equal(mapped[1]?.id, 1);
});

test('mapSupabaseRowsToJobs mixes sources chronologically by posted_date desc, created_at desc, then id desc', () => {
  const mixed = mapSupabaseRowsToJobs([
    {
      id: 101,
      title: 'LinkedIn Older',
      company: 'Company A',
      type: 'Non-Government',
      location: 'Dhaka',
      source: 'LinkedIn',
      apply_link: 'https://example.com/101',
      posted_date: '2026-12-01',
      created_at: '2026-12-01T10:00:00Z',
    },
    {
      id: 205,
      title: 'BDJobs Same Day Earlier Timestamp',
      company: 'Company B',
      type: 'Non-Government',
      location: 'Dhaka',
      source: 'BDJobs',
      apply_link: 'https://example.com/205',
      posted_date: '2026-12-02',
      created_at: '2026-12-02T08:00:00Z',
    },
    {
      id: 199,
      title: 'Google Jobs Same Day Newer Timestamp',
      company: 'Company C',
      type: 'Non-Government',
      location: 'Remote',
      source: 'Google Jobs',
      apply_link: 'https://example.com/199',
      posted_date: '2026-12-02',
      created_at: '2026-12-02T14:30:00Z',
    },
    {
      id: 300,
      title: 'LinkedIn Same Date Highest ID',
      company: 'Company D',
      type: 'Non-Government',
      location: 'Chattogram',
      source: 'LinkedIn',
      apply_link: 'https://example.com/300',
      posted_date: '2026-12-02',
      created_at: '2026-12-02T14:30:00Z',
    },
  ]);

  assert.deepEqual(
    mixed.map((job) => ({ id: job.id, source: job.source })),
    [
      { id: 300, source: 'LinkedIn' },
      { id: 199, source: 'Google Jobs' },
      { id: 205, source: 'BDJobs' },
      { id: 101, source: 'LinkedIn' },
    ]
  );
});

test('paginateItems splits lists into 20 items per page and clamps boundaries', () => {
  assert.equal(JOBS_PER_PAGE, 20);

  const items = Array.from({ length: 45 }, (_, index) => index + 1);
  const page1 = paginateItems(items, 1);
  assert.equal(page1.items.length, 20);
  assert.equal(page1.totalPages, 3);
  assert.equal(page1.hasPrevious, false);
  assert.equal(page1.hasNext, true);

  const page3 = paginateItems(items, 3);
  assert.equal(page3.items.length, 5);
  assert.equal(page3.hasPrevious, true);
  assert.equal(page3.hasNext, false);
});

test('hasAvailableJobDescription hides empty or default placeholder descriptions', () => {
  assert.equal(hasAvailableJobDescription(undefined), false);
  assert.equal(hasAvailableJobDescription('   '), false);
  assert.equal(
    hasAvailableJobDescription('No additional summary was provided with this circular.'),
    false
  );
  assert.equal(hasAvailableJobDescription('Real job details here.'), true);
});

test('toggleSavedJob adds and removes jobs cleanly without duplicates', () => {
  const first = JOBS_DATABASE[0];
  const second = JOBS_DATABASE[1];

  const afterAdd1 = toggleSavedJob([], first);
  assert.equal(afterAdd1.length, 1);
  assert.equal(afterAdd1[0]?.id, first.id);

  const afterAdd2 = toggleSavedJob(afterAdd1, second);
  assert.equal(afterAdd2.length, 2);
  assert.equal(afterAdd2[0]?.id, second.id);

  const afterRemove1 = toggleSavedJob(afterAdd2, first);
  assert.equal(afterRemove1.length, 1);
  assert.equal(afterRemove1[0]?.id, second.id);
});
