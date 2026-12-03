import test from 'node:test';
import assert from 'node:assert/strict';
import { JOBS_DATABASE } from '../data/jobs';
import {
  filterAndSortJobs,
  formatPostedDate,
  getJobCountsByType,
  JOBS_PER_PAGE,
  mapSupabaseRowsToJobs,
  mapSupabaseRowToJob,
  paginateItems,
  sortJobsByNewest,
} from './jobFilters';

test('sortJobsByNewest puts newest postedDate first and oldest last', () => {
  const sorted = sortJobsByNewest(JOBS_DATABASE);

  assert.equal(sorted.length, 6);
  assert.equal(sorted[0]?.postedDate, '2026-12-02');
  assert.equal(sorted[1]?.postedDate, '2026-12-01');
  assert.equal(sorted[sorted.length - 1]?.postedDate, '2026-11-20');

  // Ensure monotonic descending chronological order
  for (let i = 1; i < sorted.length; i += 1) {
    assert.ok(sorted[i - 1].postedDate >= sorted[i].postedDate);
  }
});

test('filterAndSortJobs filters by Government and Non-Government types', () => {
  const govJobs = filterAndSortJobs(JOBS_DATABASE, '', 'Government');
  assert.equal(govJobs.length, 3);
  assert.ok(govJobs.every((job) => job.type === 'Government'));
  assert.equal(govJobs[0]?.postedDate, '2026-12-02');

  const nonGovJobs = filterAndSortJobs(JOBS_DATABASE, '', 'Non-Government');
  assert.equal(nonGovJobs.length, 3);
  assert.ok(nonGovJobs.every((job) => job.type === 'Non-Government'));
  assert.equal(nonGovJobs[0]?.postedDate, '2026-12-01');
});

test('filterAndSortJobs searches by job title or company case-insensitively', () => {
  const byTitle = filterAndSortJobs(JOBS_DATABASE, '  engineer ', 'All');
  assert.equal(byTitle.length, 2);
  assert.equal(byTitle[0]?.id, 4); // 2026-12-02 Sub-Assistant Engineer (Civil)
  assert.equal(byTitle[1]?.id, 1); // 2026-12-01 Assistant Software Engineer

  const byCompany = filterAndSortJobs(JOBS_DATABASE, 'bkash', 'All');
  assert.equal(byCompany.length, 1);
  assert.equal(byCompany[0]?.company, 'bKash Limited');

  const combinedMismatch = filterAndSortJobs(JOBS_DATABASE, 'bKash', 'Government');
  assert.equal(combinedMismatch.length, 0);
});

test('getJobCountsByType returns accurate counts for all categories', () => {
  const counts = getJobCountsByType(JOBS_DATABASE);
  assert.deepEqual(counts, {
    All: 6,
    Government: 3,
    'Non-Government': 3,
  });
});

test('formatPostedDate formats ISO YYYY-MM-DD strings accurately', () => {
  assert.equal(formatPostedDate('2026-12-02'), 'Dec 2, 2026');
  assert.equal(formatPostedDate('2026-11-20'), 'Nov 20, 2026');
  assert.equal(formatPostedDate('invalid-date'), 'invalid-date');
});

test('mapSupabaseRowToJob normalizes snake_case columns, timestamps, and description', () => {
  const mapped = mapSupabaseRowToJob({
    id: 42,
    title: 'Assistant Director',
    company: 'Bangladesh Bank',
    type: 'government',
    location: 'Dhaka',
    source: 'facebook',
    apply_link: 'https://erecruitment.bb.org.bd/',
    posted_date: '2026-12-02T06:15:00+00:00',
    description: 'Full-time central banking role.',
  });

  assert.deepEqual(mapped, {
    id: 42,
    title: 'Assistant Director',
    company: 'Bangladesh Bank',
    type: 'Government',
    location: 'Dhaka',
    source: 'Facebook',
    applyLink: 'https://erecruitment.bb.org.bd/',
    postedDate: '2026-12-02',
    description: 'Full-time central banking role.',
  });

  const withCustomSource = mapSupabaseRowToJob({
    id: 43,
    title: 'QA Engineer',
    company: 'Tech Corp',
    type: 'Non-Government',
    location: 'Dhaka',
    source: 'LinkedIn',
    apply_link: 'https://linkedin.com/jobs/43',
    posted_date: '2026-12-01',
  });
  assert.equal(withCustomSource.source, 'LinkedIn');
  assert.equal(withCustomSource.description, undefined);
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

test('paginateItems splits lists into 20 items per page and clamps boundaries', () => {
  assert.equal(JOBS_PER_PAGE, 20);

  const items = Array.from({ length: 45 }, (_, index) => index + 1);

  const page1 = paginateItems(items, 1);
  assert.equal(page1.items.length, 20);
  assert.equal(page1.items[0], 1);
  assert.equal(page1.items[19], 20);
  assert.equal(page1.currentPage, 1);
  assert.equal(page1.totalPages, 3);
  assert.equal(page1.startItem, 1);
  assert.equal(page1.endItem, 20);
  assert.equal(page1.hasPrevious, false);
  assert.equal(page1.hasNext, true);

  const page2 = paginateItems(items, 2);
  assert.equal(page2.items.length, 20);
  assert.equal(page2.items[0], 21);
  assert.equal(page2.items[19], 40);
  assert.equal(page2.hasPrevious, true);
  assert.equal(page2.hasNext, true);

  const page3 = paginateItems(items, 3);
  assert.equal(page3.items.length, 5);
  assert.equal(page3.items[0], 41);
  assert.equal(page3.items[4], 45);
  assert.equal(page3.startItem, 41);
  assert.equal(page3.endItem, 45);
  assert.equal(page3.hasPrevious, true);
  assert.equal(page3.hasNext, false);

  const clampedHigh = paginateItems(items, 99);
  assert.equal(clampedHigh.currentPage, 3);

  const emptyPage = paginateItems([], 1);
  assert.equal(emptyPage.items.length, 0);
  assert.equal(emptyPage.totalPages, 1);
  assert.equal(emptyPage.hasPrevious, false);
  assert.equal(emptyPage.hasNext, false);
});

test('hasAvailableJobDescription hides empty or default placeholder descriptions', async () => {
  const { hasAvailableJobDescription } = await import('./jobFilters');

  assert.equal(hasAvailableJobDescription(undefined), false);
  assert.equal(hasAvailableJobDescription(null), false);
  assert.equal(hasAvailableJobDescription('   '), false);
  assert.equal(
    hasAvailableJobDescription('No additional summary was provided with this circular.'),
    false
  );
  assert.equal(
    hasAvailableJobDescription('Full-time engineering position in Dhaka.'),
    true
  );
});
