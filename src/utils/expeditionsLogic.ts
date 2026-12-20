import type {
  BudgetCategory,
  BudgetEstimateItem,
  CurrencyCode,
  Destination,
  DestinationRegion,
  DestinationSortOption,
  ExpeditionCategory,
  FaqItem,
  InquiryErrors,
  InquiryFormData,
  ItineraryItem,
  PlannedTrip,
  SupportCategoryId,
  TripStatus,
} from '../types/expedition';

export const MIN_TRAVELERS = 1;
export const MAX_TRAVELERS = 16;

// Approximate static conversion display factor strictly for user-entered estimates
export const USD_TO_IDR_APPROX = 16000;

export const BUDGET_CATEGORIES: BudgetCategory[] = [
  'Transportation',
  'Accommodation',
  'Food',
  'Activities',
  'Other expenses',
];

export const TRAVEL_PREFERENCES_OPTIONS = [
  'Private Yacht / Vessel',
  'Snorkeling & Diving',
  'Volcanic & Ridge Trekking',
  'Cultural Heritage',
  'Wildlife & Photography',
] as const;

export function filterAndSortDestinations(
  destinations: Destination[],
  options: {
    category?: ExpeditionCategory;
    region?: DestinationRegion;
    searchQuery?: string;
    sortBy?: DestinationSortOption;
  }
): Destination[] {
  const category = options.category ?? 'All';
  const region = options.region ?? 'All';
  const normalizedQuery = (options.searchQuery ?? '').trim().toLowerCase();
  const sortBy = options.sortBy ?? 'featured';

  const filtered = destinations.filter((item) => {
    if (category !== 'All' && item.category !== category) return false;
    if (region !== 'All' && item.region !== region) return false;
    if (!normalizedQuery) return true;

    const searchableText = [
      item.name,
      item.province,
      item.country,
      item.region,
      item.actualLocation,
      item.category,
      item.shortDescription,
      ...item.activities,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  if (sortBy === 'name_asc') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === 'name_desc') {
    sorted.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortBy === 'season') {
    sorted.sort((a, b) => a.bestVisitingPeriod.localeCompare(b.bestVisitingPeriod));
  }
  return sorted;
}

export function filterDestinations(
  destinations: Destination[],
  category: ExpeditionCategory,
  searchQuery: string = ''
): Destination[] {
  return filterAndSortDestinations(destinations, { category, searchQuery });
}

export function paginateItems<T>(items: T[], limit: number): T[] {
  if (limit <= 0) return [];
  return items.slice(0, limit);
}

export function getCategoryCounts(
  destinations: Destination[]
): Record<ExpeditionCategory, number> {
  const counts: Record<ExpeditionCategory, number> = {
    All: destinations.length,
    'Marine & Reef': 0,
    'Volcanic & Highland': 0,
    'Island & Wildlife': 0,
    'Cultural & Heritage': 0,
  };

  for (const dest of destinations) {
    counts[dest.category] = (counts[dest.category] ?? 0) + 1;
  }

  return counts;
}

export function getRelatedDestinations(
  destinations: Destination[],
  relatedIds: string[]
): Destination[] {
  const idSet = new Set(relatedIds);
  return destinations.filter((item) => idSet.has(item.id));
}

export function adjustTravelerCount(
  current: number,
  delta: number,
  min: number = MIN_TRAVELERS,
  max: number = MAX_TRAVELERS
): number {
  const next = Math.round(current + delta);
  if (next < min) return min;
  if (next > max) return max;
  return next;
}

export function formatTravelerLabel(count: number): string {
  return count === 1 ? '1 Traveler' : `${count} Travelers`;
}

export function togglePreference(current: string[], preference: string): string[] {
  if (current.includes(preference)) {
    return current.filter((item) => item !== preference);
  }
  return [...current, preference];
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateInquiryForm(
  data: InquiryFormData,
  todayIso: string
): InquiryErrors {
  const errors: InquiryErrors = {};

  if (data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.destinationId.trim()) {
    errors.destinationId = 'Please select a destination.';
  }

  if (!data.departureDate.trim()) {
    errors.departureDate = 'Please select a departure date.';
  } else if (data.departureDate < todayIso) {
    errors.departureDate = 'Departure date cannot be in the past.';
  }

  if (!data.returnDate.trim()) {
    errors.returnDate = 'Please select a return date.';
  } else if (data.departureDate && data.returnDate < data.departureDate) {
    errors.returnDate = 'Return date cannot precede the departure date.';
  }

  if (
    !Number.isInteger(data.travelers) ||
    data.travelers < MIN_TRAVELERS ||
    data.travelers > MAX_TRAVELERS
  ) {
    errors.travelers = `Please select between ${MIN_TRAVELERS} and ${MAX_TRAVELERS} travelers.`;
  }

  if (data.message.trim().length > 1200) {
    errors.message = 'Additional message must be 1,200 characters or fewer.';
  }

  return errors;
}

export interface TripFormErrors {
  title?: string;
  destinationId?: string;
  startDate?: string;
  endDate?: string;
  travelers?: string;
}

export function validateTripInput(input: {
  title: string;
  destinationId: string;
  startDate: string;
  endDate: string;
  travelers: number;
}): TripFormErrors {
  const errors: TripFormErrors = {};
  if (input.title.trim().length < 2) {
    errors.title = 'Trip title must be at least 2 characters.';
  }
  if (!input.destinationId.trim()) {
    errors.destinationId = 'Please choose a destination.';
  }
  if (!input.startDate.trim()) {
    errors.startDate = 'Please choose a start date.';
  }
  if (!input.endDate.trim()) {
    errors.endDate = 'Please choose an end date.';
  } else if (input.startDate && input.endDate < input.startDate) {
    errors.endDate = 'Return date cannot be earlier than start date.';
  }
  if (!Number.isInteger(input.travelers) || input.travelers < 1 || input.travelers > 24) {
    errors.travelers = 'Travelers must be between 1 and 24.';
  }
  return errors;
}

export function classifyTripStatus(
  trip: Pick<PlannedTrip, 'startDate' | 'endDate'>,
  todayIso: string
): TripStatus {
  if (trip.endDate < todayIso) return 'past';
  if (trip.startDate <= todayIso && trip.endDate >= todayIso) return 'current';
  return 'upcoming';
}

export function sortItineraryItems(items: ItineraryItem[]): ItineraryItem[] {
  return [...items].sort((a, b) => {
    if (a.dayNumber !== b.dayNumber) return a.dayNumber - b.dayNumber;
    return a.sortOrder - b.sortOrder;
  });
}

export function reorderItineraryItem(
  items: ItineraryItem[],
  itemId: string,
  direction: 'up' | 'down'
): ItineraryItem[] {
  const target = items.find((i) => i.id === itemId);
  if (!target) return items;

  const sameDay = sortItineraryItems(
    items.filter((i) => i.dayNumber === target.dayNumber)
  );
  const idx = sameDay.findIndex((i) => i.id === itemId);
  if (idx === -1) return items;

  const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (swapIdx < 0 || swapIdx >= sameDay.length) return items;

  const swapped = [...sameDay];
  const temp = swapped[idx];
  swapped[idx] = swapped[swapIdx];
  swapped[swapIdx] = temp;

  const updatedOrders = new Map<string, number>();
  swapped.forEach((item, index) => {
    updatedOrders.set(item.id, index + 1);
  });

  return items.map((item) =>
    updatedOrders.has(item.id)
      ? { ...item, sortOrder: updatedOrders.get(item.id)! }
      : item
  );
}

export function summarizeBudget(items: BudgetEstimateItem[]): {
  totalUsd: number;
  byCategory: Record<BudgetCategory, number>;
} {
  const byCategory: Record<BudgetCategory, number> = {
    Transportation: 0,
    Accommodation: 0,
    Food: 0,
    Activities: 0,
    'Other expenses': 0,
  };
  let totalUsd = 0;

  for (const item of items) {
    const safeAmount = Number.isFinite(item.amountUsd) && item.amountUsd > 0 ? item.amountUsd : 0;
    byCategory[item.category] = (byCategory[item.category] ?? 0) + safeAmount;
    totalUsd += safeAmount;
  }

  return {
    totalUsd: Math.round(totalUsd * 100) / 100,
    byCategory,
  };
}

export function formatEstimateCurrency(
  amountUsd: number,
  currency: CurrencyCode
): string {
  const safe = Number.isFinite(amountUsd) ? amountUsd : 0;
  if (currency === 'IDR') {
    const idr = Math.round(safe * USD_TO_IDR_APPROX);
    return `IDR ${idr.toLocaleString('en-US')}`;
  }
  return `$${safe.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function filterFaqs(
  faqs: FaqItem[],
  categoryId: SupportCategoryId | 'all',
  query: string,
  lang: 'en' | 'id' = 'en'
): FaqItem[] {
  const norm = query.trim().toLowerCase();
  return faqs.filter((item) => {
    if (categoryId !== 'all' && item.categoryId !== categoryId) return false;
    if (!norm) return true;
    const text =
      lang === 'id'
        ? `${item.questionId} ${item.answerId} ${item.question}`
        : `${item.question} ${item.answer}`;
    return text.toLowerCase().includes(norm);
  });
}

export interface SupportTicketValidationErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  description?: string;
}

export function validateSupportTicket(input: {
  fullName: string;
  email: string;
  subject: string;
  description: string;
}): SupportTicketValidationErrors {
  const errors: SupportTicketValidationErrors = {};
  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please provide your full name (at least 2 characters).';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Please provide a valid contact email.';
  }
  if (input.subject.trim().length < 4) {
    errors.subject = 'Subject must be at least 4 characters.';
  }
  if (input.description.trim().length < 10) {
    errors.description = 'Description must be at least 10 characters.';
  }
  return errors;
}

export function buildWhatsAppInquiryUrl(
  phoneNumber: string,
  data: Pick<
    InquiryFormData,
    'fullName' | 'destinationId' | 'departureDate' | 'returnDate' | 'travelers' | 'preferences' | 'message'
  >,
  destinationLabel: string
): string {
  const cleanPhone = phoneNumber.replace(/[^\d]/g, '') || '628110000000';
  const lines = [
    'Hello Arunika Explorer,',
    `I would like to inquire about an expedition to ${destinationLabel}.`,
    data.fullName.trim() ? `Name: ${data.fullName.trim()}` : null,
    data.departureDate ? `Departure Date: ${data.departureDate}` : null,
    data.returnDate ? `Return Date: ${data.returnDate}` : null,
    `Travelers: ${formatTravelerLabel(data.travelers)}`,
    data.preferences.length > 0
      ? `Preferences: ${data.preferences.join(', ')}`
      : null,
    data.message.trim() ? `Notes: ${data.message.trim()}` : null,
  ].filter(Boolean);

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export interface SectionPosition {
  id: string;
  top: number;
  height: number;
}

export function getActiveSectionId(
  sections: SectionPosition[],
  scrollY: number,
  headerOffset: number = 140
): string {
  if (sections.length === 0) return 'hero';
  const probe = scrollY + headerOffset;
  let active = sections[0].id;

  for (const section of sections) {
    if (probe >= section.top) {
      active = section.id;
    }
  }

  return active;
}

export function buildInquiryReference(seedDate: Date = new Date()): string {
  const year = seedDate.getFullYear();
  const suffix = String(seedDate.getTime()).slice(-4);
  return `ARN-${year}-${suffix}`;
}

export interface CalendarDayCell {
  isoDate: string;
  dayOfMonth: number;
  inCurrentMonth: boolean;
}

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const d = new Date(Date.UTC(year, monthIndex, day));
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dt = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${dt}`;
}

export function buildCalendarMonthGrid(
  year: number,
  monthIndex: number
): CalendarDayCell[] {
  const firstWeekday = new Date(Date.UTC(year, monthIndex, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;

  const cells: CalendarDayCell[] = [];
  for (let i = 0; i < totalCells; i++) {
    const offsetDay = i - firstWeekday + 1;
    const d = new Date(Date.UTC(year, monthIndex, offsetDay));
    cells.push({
      isoDate: toIsoDate(year, monthIndex, offsetDay),
      dayOfMonth: d.getUTCDate(),
      inCurrentMonth: offsetDay >= 1 && offsetDay <= daysInMonth,
    });
  }
  return cells;
}

export function stepYearMonth(
  year: number,
  monthIndex: number,
  deltaMonths: number
): { year: number; monthIndex: number } {
  const d = new Date(Date.UTC(year, monthIndex + deltaMonths, 1));
  return {
    year: d.getUTCFullYear(),
    monthIndex: d.getUTCMonth(),
  };
}

export function formatDisplayDateRange(
  startIso: string,
  endIso: string,
  locale: 'en' | 'id' = 'en'
): string {
  if (!startIso) return '';
  const fmt = new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const start = new Date(`${startIso}T00:00:00Z`);
  if (Number.isNaN(start.getTime())) return startIso;
  if (!endIso) return fmt.format(start);
  const end = new Date(`${endIso}T00:00:00Z`);
  if (Number.isNaN(end.getTime())) return fmt.format(start);
  return `${fmt.format(start)} - ${fmt.format(end)}`;
}
