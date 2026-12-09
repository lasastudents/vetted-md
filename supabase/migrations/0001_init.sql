-- =====================================================================
-- Phase 1 (now): form submissions
-- =====================================================================
create table if not exists public.form_submissions (
  id          uuid primary key default gen_random_uuid(),
  kind        text not null check (kind in ('clinician_interest', 'brand_inquiry')),
  data        jsonb not null,
  status      text not null default 'new' check (status in ('new', 'contacted', 'approved', 'rejected', 'archived')),
  created_at  timestamptz not null default now()
);
create index if not exists form_submissions_kind_created_idx on public.form_submissions (kind, created_at desc);

-- Only the server (service role) writes; nobody reads via the public API.
alter table public.form_submissions enable row level security;

-- =====================================================================
-- Phase 2 (clinician portal) foundations. Safe to run now; unused until then.
-- Supabase Auth owns auth.users; profiles hold role + verification state.
-- =====================================================================
do $$ begin
  create type public.user_role as enum ('clinician', 'admin', 'brand');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.verification_status as enum ('pending', 'verified', 'rejected');
exception when duplicate_object then null; end $$;

create table if not exists public.profiles (
  id             uuid primary key references auth.users (id) on delete cascade,
  role           public.user_role not null default 'clinician',
  full_name      text,
  credential     text,
  specialty      text,
  npi            text,
  license_states text[],
  verification   public.verification_status not null default 'pending',
  created_at     timestamptz not null default now()
);
alter table public.profiles enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.is_verified_clinician() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'clinician' and verification = 'verified'
  );
$$;

drop policy if exists "read own profile" on public.profiles;
create policy "read own profile" on public.profiles
  for select using (id = auth.uid() or public.is_admin());

drop policy if exists "admins manage profiles" on public.profiles;
create policy "admins manage profiles" on public.profiles
  for all using (public.is_admin()) with check (public.is_admin());

-- Sample inventory offered to clinicians
create table if not exists public.sample_offers (
  id              uuid primary key default gen_random_uuid(),
  product_name    text not null,
  brand           text not null,
  description     text,
  species         text not null default 'Human' check (species in ('Human', 'Pet')),
  quantity_total  int not null check (quantity_total >= 0),
  available_until date,
  active          boolean not null default true,
  created_at      timestamptz not null default now()
);
alter table public.sample_offers enable row level security;

drop policy if exists "verified clinicians see active offers" on public.sample_offers;
create policy "verified clinicians see active offers" on public.sample_offers
  for select using ((active and public.is_verified_clinician()) or public.is_admin());

drop policy if exists "admins manage offers" on public.sample_offers;
create policy "admins manage offers" on public.sample_offers
  for all using (public.is_admin()) with check (public.is_admin());

-- Claims of samples by clinicians
create table if not exists public.sample_claims (
  id          uuid primary key default gen_random_uuid(),
  offer_id    uuid not null references public.sample_offers (id) on delete cascade,
  clinician_id uuid not null references public.profiles (id) on delete cascade,
  status      text not null default 'requested' check (status in ('requested', 'shipped', 'delivered', 'cancelled')),
  created_at  timestamptz not null default now(),
  unique (offer_id, clinician_id)
);
alter table public.sample_claims enable row level security;

drop policy if exists "clinicians see own claims" on public.sample_claims;
create policy "clinicians see own claims" on public.sample_claims
  for select using (clinician_id = auth.uid() or public.is_admin());

drop policy if exists "verified clinicians create claims" on public.sample_claims;
create policy "verified clinicians create claims" on public.sample_claims
  for insert with check (clinician_id = auth.uid() and public.is_verified_clinician());

drop policy if exists "admins manage claims" on public.sample_claims;
create policy "admins manage claims" on public.sample_claims
  for all using (public.is_admin()) with check (public.is_admin());
