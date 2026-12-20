import test from 'node:test';
import assert from 'node:assert/strict';
import { DESTINATIONS } from '../data/expeditionsData';
import { HELP_FAQS } from '../data/helpCenterData';
import {
  adjustTravelerCount,
  buildCalendarMonthGrid,
  buildWhatsAppInquiryUrl,
  classifyTripStatus,
  filterAndSortDestinations,
  filterDestinations,
  filterFaqs,
  formatDisplayDateRange,
  formatEstimateCurrency,
  getCategoryCounts,
  paginateItems,
  reorderItineraryItem,
  stepYearMonth,
  summarizeBudget,
  validateInquiryForm,
  validateSupportTicket,
  validateTripInput,
} from './expeditionsLogic';

test('filterDestinations filters by category and search query across 9 destinations', () => {
  assert.equal(DESTINATIONS.length, 9);
  const all = filterDestinations(DESTINATIONS, 'All', '');
  assert.equal(all.length, 9);

  const cultural = filterAndSortDestinations(DESTINATIONS, {
    category: 'Cultural & Heritage',
  });
  assert.equal(cultural.length, 2);

  const norway = filterAndSortDestinations(DESTINATIONS, {
    region: 'Northern Europe',
  });
  assert.equal(norway.length, 1);
  assert.equal(norway[0].id, 'lofoten');

  const sortedAsc = filterAndSortDestinations(DESTINATIONS, {
    sortBy: 'name_asc',
  });
  assert.equal(sortedAsc[0].id, 'bali');
});

test('paginateItems slices destination list cleanly', () => {
  const page1 = paginateItems(DESTINATIONS, 6);
  assert.equal(page1.length, 6);
  const page2 = paginateItems(DESTINATIONS, 12);
  assert.equal(page2.length, 9);
});

test('getCategoryCounts accurately totals every category', () => {
  const counts = getCategoryCounts(DESTINATIONS);
  assert.equal(counts.All, 9);
  assert.equal(counts['Marine & Reef'], 3);
  assert.equal(counts['Volcanic & Highland'], 2);
  assert.equal(counts['Island & Wildlife'], 2);
  assert.equal(counts['Cultural & Heritage'], 2);
});

test('adjustTravelerCount respects min and max bounds', () => {
  assert.equal(adjustTravelerCount(1, -1), 1);
  assert.equal(adjustTravelerCount(2, 1), 3);
  assert.equal(adjustTravelerCount(16, 1), 16);
});

test('validateInquiryForm catches missing or inverted dates and invalid email', () => {
  const errors = validateInquiryForm(
    {
      fullName: 'A',
      email: 'not-an-email',
      destinationId: '',
      departureDate: '2026-01-01',
      returnDate: '2025-12-30',
      travelers: 0,
      preferences: [],
      message: '',
    },
    '2026-06-01'
  );

  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.destinationId);
  assert.ok(errors.departureDate);
  assert.ok(errors.returnDate);
  assert.ok(errors.travelers);
});

test('validateTripInput and classifyTripStatus accurately validate and categorize trips', () => {
  const badTrip = validateTripInput({
    title: 'X',
    destinationId: '',
    startDate: '2027-05-10',
    endDate: '2027-05-01',
    travelers: 0,
  });
  assert.ok(badTrip.title);
  assert.ok(badTrip.destinationId);
  assert.ok(badTrip.endDate);
  assert.ok(badTrip.travelers);

  assert.equal(
    classifyTripStatus({ startDate: '2026-01-01', endDate: '2026-01-05' }, '2026-06-01'),
    'past'
  );
  assert.equal(
    classifyTripStatus({ startDate: '2026-05-28', endDate: '2026-06-05' }, '2026-06-01'),
    'current'
  );
  assert.equal(
    classifyTripStatus({ startDate: '2026-08-01', endDate: '2026-08-07' }, '2026-06-01'),
    'upcoming'
  );
});

test('reorderItineraryItem swaps ordering cleanly within the same day', () => {
  const items = [
    { id: 'a', dayNumber: 1, sortOrder: 1, title: 'Arrive', timeLabel: '09:00', notes: '' },
    { id: 'b', dayNumber: 1, sortOrder: 2, title: 'Snorkel', timeLabel: '14:00', notes: '' },
    { id: 'c', dayNumber: 2, sortOrder: 1, title: 'Hike', timeLabel: '06:00', notes: '' },
  ];
  const moved = reorderItineraryItem(items, 'b', 'up');
  const first = moved.find((i) => i.id === 'b')!;
  const second = moved.find((i) => i.id === 'a')!;
  assert.equal(first.sortOrder, 1);
  assert.equal(second.sortOrder, 2);
});

test('summarizeBudget and formatEstimateCurrency compute user-entered estimates strictly', () => {
  const summary = summarizeBudget([
    { id: '1', category: 'Transportation', label: 'Ferry', amountUsd: 45.5 },
    { id: '2', category: 'Accommodation', label: 'Homestay', amountUsd: 120 },
    { id: '3', category: 'Food', label: 'Meals', amountUsd: 35 },
  ]);
  assert.equal(summary.totalUsd, 200.5);
  assert.equal(summary.byCategory.Transportation, 45.5);
  assert.equal(summary.byCategory.Activities, 0);
  assert.equal(formatEstimateCurrency(100, 'USD'), '$100.00');
  assert.equal(formatEstimateCurrency(100, 'IDR'), 'IDR 1,600,000');
});

test('filterFaqs and validateSupportTicket enforce Help Center validation', () => {
  const matches = filterFaqs(HELP_FAQS, 'all', 'Supabase', 'en');
  assert.ok(matches.length >= 1);

  const ticketErr = validateSupportTicket({
    fullName: 'B',
    email: 'invalid',
    subject: 'Hi',
    description: 'Too short',
  });
  assert.ok(ticketErr.fullName);
  assert.ok(ticketErr.email);
  assert.ok(ticketErr.subject);
  assert.ok(ticketErr.description);
});

test('buildWhatsAppInquiryUrl encodes destination and details properly', () => {
  const url = buildWhatsAppInquiryUrl(
    '+62 811-000-000',
    {
      fullName: 'Rina Kusuma',
      destinationId: 'raja-ampat',
      departureDate: '2027-03-10',
      returnDate: '2027-03-16',
      travelers: 4,
      preferences: ['Private Yacht / Vessel'],
      message: 'Family charter inquiry',
    },
    'Raja Ampat'
  );
  assert.ok(url.startsWith('https://wa.me/62811000000?text='));
  assert.ok(decodeURIComponent(url).includes('Raja Ampat'));
});

test('buildCalendarMonthGrid, stepYearMonth, and formatDisplayDateRange compute calendar grids cleanly', () => {
  // Dec 2026 starts on Tuesday (weekday index 2) and has 31 days -> 35 cells (5 rows)
  const cells = buildCalendarMonthGrid(2026, 11);
  assert.equal(cells.length % 7, 0);
  const inMonth = cells.filter((c) => c.inCurrentMonth);
  assert.equal(inMonth.length, 31);
  assert.equal(inMonth[0].isoDate, '2026-12-01');
  assert.equal(inMonth[30].isoDate, '2026-12-31');

  const nextMonth = stepYearMonth(2026, 11, 1);
  assert.deepEqual(nextMonth, { year: 2027, monthIndex: 0 });
  const prevMonth = stepYearMonth(2026, 0, -1);
  assert.deepEqual(prevMonth, { year: 2025, monthIndex: 11 });

  const formatted = formatDisplayDateRange('2027-02-01', '2027-02-20', 'en');
  assert.ok(formatted.includes('Feb'));
  assert.ok(formatted.includes('2027'));
});
