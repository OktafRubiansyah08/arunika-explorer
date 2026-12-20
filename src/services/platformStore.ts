import type {
  AppLanguage,
  CurrencyCode,
  PlannedTrip,
  SupportTicket,
  TicketMessage,
} from '../types/expedition';
import { supabase } from './supabaseClient';

const KEYS = {
  favorites: 'arunika_favorites_v1',
  trips: 'arunika_trips_v1',
  tickets: 'arunika_tickets_v1',
  faqVotes: 'arunika_faq_votes_v1',
  language: 'arunika_language_v1',
  currency: 'arunika_currency_v1',
  guestName: 'arunika_guest_name_v1',
} as const;

export interface FaqVoteRecord {
  helpful: number;
  notHelpful: number;
  userVote?: 'helpful' | 'not_helpful';
}

function safeReadJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota exceptions cleanly
  }
}

export function loadLocalFavorites(): string[] {
  return safeReadJson<string[]>(KEYS.favorites, []);
}

export function saveLocalFavorites(ids: string[]): void {
  safeWriteJson(KEYS.favorites, ids);
}

export function loadLocalTrips(): PlannedTrip[] {
  return safeReadJson<PlannedTrip[]>(KEYS.trips, []);
}

export function saveLocalTrips(trips: PlannedTrip[]): void {
  safeWriteJson(KEYS.trips, trips);
}

export function loadLocalTickets(): SupportTicket[] {
  return safeReadJson<SupportTicket[]>(KEYS.tickets, []);
}

export function saveLocalTickets(tickets: SupportTicket[]): void {
  safeWriteJson(KEYS.tickets, tickets);
}

export function loadFaqVotes(): Record<string, FaqVoteRecord> {
  return safeReadJson<Record<string, FaqVoteRecord>>(KEYS.faqVotes, {});
}

export function saveFaqVotes(votes: Record<string, FaqVoteRecord>): void {
  safeWriteJson(KEYS.faqVotes, votes);
}

export function loadLanguagePreference(): AppLanguage {
  const val = safeReadJson<string>(KEYS.language, 'en');
  return val === 'id' ? 'id' : 'en';
}

export function saveLanguagePreference(lang: AppLanguage): void {
  safeWriteJson(KEYS.language, lang);
}

export function loadCurrencyPreference(): CurrencyCode {
  const val = safeReadJson<string>(KEYS.currency, 'USD');
  return val === 'IDR' ? 'IDR' : 'USD';
}

export function saveCurrencyPreference(currency: CurrencyCode): void {
  safeWriteJson(KEYS.currency, currency);
}

export function loadGuestDisplayName(): string {
  return safeReadJson<string>(KEYS.guestName, 'Guest Explorer');
}

export function saveGuestDisplayName(name: string): void {
  safeWriteJson(KEYS.guestName, name.trim() || 'Guest Explorer');
}

export function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

// Optional Supabase Cloud Sync helpers (only invoked when authenticated & configured)
export async function fetchSupabaseUserData(userId: string): Promise<{
  favorites: string[];
  trips: PlannedTrip[];
  tickets: SupportTicket[];
} | null> {
  if (!supabase) return null;

  const [favRes, tripsRes, itemsRes, budgetRes, ticketsRes, msgRes] =
    await Promise.all([
      supabase.from('favorites').select('destination_id').eq('user_id', userId),
      supabase
        .from('trips')
        .select('*')
        .eq('user_id', userId)
        .order('start_date', { ascending: true }),
      supabase
        .from('itinerary_items')
        .select('*')
        .eq('user_id', userId)
        .order('day_number', { ascending: true }),
      supabase.from('budget_items').select('*').eq('user_id', userId),
      supabase
        .from('support_tickets')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false }),
      supabase
        .from('ticket_messages')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: true }),
    ]);

  if (favRes.error || tripsRes.error || ticketsRes.error) {
    throw new Error('Unable to fetch user workspace records from Supabase.');
  }

  const favorites = (favRes.data ?? []).map((r) => String(r.destination_id));

  const itineraryRows = itemsRes.data ?? [];
  const budgetRows = budgetRes.data ?? [];

  const trips: PlannedTrip[] = (tripsRes.data ?? []).map((row) => ({
    id: String(row.id),
    title: String(row.title),
    destinationId: String(row.destination_id),
    startDate: String(row.start_date),
    endDate: String(row.end_date),
    travelers: Number(row.travelers) || 2,
    notes: String(row.notes ?? ''),
    updatedAt: String(row.updated_at ?? new Date().toISOString()),
    itinerary: itineraryRows
      .filter((i) => String(i.trip_id) === String(row.id))
      .map((i) => ({
        id: String(i.id),
        dayNumber: Number(i.day_number),
        sortOrder: Number(i.sort_order),
        title: String(i.title),
        timeLabel: String(i.time_label ?? ''),
        notes: String(i.notes ?? ''),
      })),
    budgetItems: budgetRows
      .filter((b) => String(b.trip_id) === String(row.id))
      .map((b) => ({
        id: String(b.id),
        category: b.category,
        label: String(b.label),
        amountUsd: Number(b.amount_usd) || 0,
      })),
  }));

  const msgRows = msgRes.data ?? [];
  const tickets: SupportTicket[] = (ticketsRes.data ?? []).map((t) => ({
    id: String(t.id),
    referenceCode: String(t.reference_code),
    fullName: String(t.full_name),
    email: String(t.email),
    categoryId: t.category,
    subject: String(t.subject),
    description: String(t.description),
    attachmentName: t.attachment_name ? String(t.attachment_name) : undefined,
    status: t.status,
    createdAt: String(t.created_at),
    updatedAt: String(t.updated_at),
    messages: msgRows
      .filter((m) => String(m.ticket_id) === String(t.id))
      .map(
        (m): TicketMessage => ({
          id: String(m.id),
          sender: m.sender,
          body: String(m.body),
          createdAt: String(m.created_at),
        })
      ),
  }));

  return { favorites, trips, tickets };
}

export async function toggleFavoriteInSupabase(
  userId: string,
  destinationId: string,
  shouldSave: boolean
): Promise<void> {
  if (!supabase) return;
  if (shouldSave) {
    await supabase
      .from('favorites')
      .upsert(
        { user_id: userId, destination_id: destinationId },
        { onConflict: 'user_id,destination_id' }
      );
  } else {
    await supabase
      .from('favorites')
      .delete()
      .eq('user_id', userId)
      .eq('destination_id', destinationId);
  }
}

export async function upsertTripInSupabase(
  userId: string,
  trip: PlannedTrip
): Promise<void> {
  if (!supabase) return;
  await supabase.from('trips').upsert({
    id: trip.id,
    user_id: userId,
    title: trip.title,
    destination_id: trip.destinationId,
    start_date: trip.startDate,
    end_date: trip.endDate,
    travelers: trip.travelers,
    notes: trip.notes,
    updated_at: new Date().toISOString(),
  });

  await supabase.from('itinerary_items').delete().eq('trip_id', trip.id);
  if (trip.itinerary.length > 0) {
    await supabase.from('itinerary_items').insert(
      trip.itinerary.map((item) => ({
        id: item.id,
        trip_id: trip.id,
        user_id: userId,
        day_number: item.dayNumber,
        sort_order: item.sortOrder,
        title: item.title,
        time_label: item.timeLabel,
        notes: item.notes,
      }))
    );
  }

  await supabase.from('budget_items').delete().eq('trip_id', trip.id);
  if (trip.budgetItems.length > 0) {
    await supabase.from('budget_items').insert(
      trip.budgetItems.map((b) => ({
        id: b.id,
        trip_id: trip.id,
        user_id: userId,
        category: b.category,
        label: b.label,
        amount_usd: b.amountUsd,
      }))
    );
  }
}

export async function deleteTripInSupabase(
  userId: string,
  tripId: string
): Promise<void> {
  if (!supabase) return;
  await supabase.from('trips').delete().eq('id', tripId).eq('user_id', userId);
}

export async function createTicketInSupabase(
  userId: string,
  ticket: SupportTicket
): Promise<void> {
  if (!supabase) return;
  await supabase.from('support_tickets').insert({
    id: ticket.id,
    reference_code: ticket.referenceCode,
    user_id: userId,
    full_name: ticket.fullName,
    email: ticket.email,
    category: ticket.categoryId,
    subject: ticket.subject,
    description: ticket.description,
    attachment_name: ticket.attachmentName ?? null,
    status: ticket.status,
  });

  if (ticket.messages.length > 0) {
    await supabase.from('ticket_messages').insert(
      ticket.messages.map((m) => ({
        id: m.id,
        ticket_id: ticket.id,
        user_id: userId,
        sender: m.sender,
        body: m.body,
      }))
    );
  }
}

export async function appendTicketMessageInSupabase(
  userId: string,
  ticketId: string,
  message: TicketMessage
): Promise<void> {
  if (!supabase) return;
  await supabase.from('ticket_messages').insert({
    id: message.id,
    ticket_id: ticketId,
    user_id: userId,
    sender: message.sender,
    body: message.body,
  });
}
