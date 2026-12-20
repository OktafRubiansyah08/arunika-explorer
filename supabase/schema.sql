-- Arunika Explorer — Optional Supabase PostgreSQL Schema & Row-Level Security
-- Run this SQL inside your Supabase project SQL Editor after enabling Email/Password Auth.
-- Notice: All application tables isolate rows per authenticated user via auth.uid().

create extension if not exists "pgcrypto";

-- 1. Explorer Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  preferred_language text not null default 'en' check (preferred_language in ('en', 'id')),
  preferred_currency text not null default 'USD' check (preferred_currency in ('USD', 'IDR')),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- 2. Saved Favorite Destinations
create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  destination_id text not null,
  created_at timestamptz not null default now(),
  unique (user_id, destination_id)
);

alter table public.favorites enable row level security;

create policy "Users can manage own favorites"
  on public.favorites for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 3. Planned Trips
create table if not exists public.trips (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  destination_id text not null,
  start_date date not null,
  end_date date not null,
  travelers integer not null default 2 check (travelers between 1 and 24),
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (end_date >= start_date)
);

alter table public.trips enable row level security;

create policy "Users can manage own trips"
  on public.trips for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 4. Day-by-Day Itinerary Items
create table if not exists public.itinerary_items (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references public.trips (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  day_number integer not null check (day_number >= 1),
  sort_order integer not null default 0,
  title text not null,
  time_label text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now()
);

alter table public.itinerary_items enable row level security;

create policy "Users can manage own itinerary items"
  on public.itinerary_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 5. User-Entered Cost Estimate Items
create table if not exists public.budget_items (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references public.trips (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  category text not null check (
    category in ('Transportation', 'Accommodation', 'Food', 'Activities', 'Other expenses')
  ),
  label text not null,
  amount_usd numeric(12, 2) not null default 0 check (amount_usd >= 0),
  created_at timestamptz not null default now()
);

alter table public.budget_items enable row level security;

create policy "Users can manage own budget items"
  on public.budget_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 6. Help Center Support Tickets
create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  user_id uuid not null references auth.users (id) on delete cascade,
  full_name text not null,
  email text not null,
  category text not null,
  subject text not null,
  description text not null,
  attachment_name text,
  status text not null default 'open' check (status in ('open', 'pending_user', 'resolved')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.support_tickets enable row level security;

create policy "Users can manage own support tickets"
  on public.support_tickets for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 7. Support Ticket Follow-Up Messages
create table if not exists public.ticket_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.support_tickets (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  sender text not null default 'traveler' check (sender in ('traveler', 'system_note')),
  body text not null,
  created_at timestamptz not null default now()
);

alter table public.ticket_messages enable row level security;

create policy "Users can manage own ticket messages"
  on public.ticket_messages for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
