-- Baseline for clean installs; existing waitlist tables are preserved.
create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  restaurant text not null,
  email text not null unique,
  city text,
  locale text not null default 'en' check (locale in ('en','nl')),
  source text not null default 'landing',
  user_agent text,
  ip_hash text
);
alter table public.waitlist enable row level security;
revoke all on public.waitlist from public, anon, authenticated;
grant select, insert, update, delete on public.waitlist to service_role;
