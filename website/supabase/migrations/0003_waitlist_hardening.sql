alter table public.waitlist alter column phone drop not null;
alter table public.waitlist alter column city drop not null;
update public.waitlist set phone = null where phone = '000000';
alter table public.waitlist enable row level security;
revoke all on public.waitlist from public, anon, authenticated;
grant select, insert, update, delete on public.waitlist to service_role;
-- Existing case-insensitive duplicates must be reviewed before applying this migration.
create unique index if not exists waitlist_email_normalized_unique on public.waitlist (lower(btrim(email)));
create table if not exists public.waitlist_rate_limits (
  key text not null,
  window_start timestamptz not null,
  hits integer not null check (hits > 0),
  primary key (key, window_start)
);
alter table public.waitlist_rate_limits enable row level security;
revoke all on public.waitlist_rate_limits from public, anon, authenticated;
grant select, insert, update, delete on public.waitlist_rate_limits to service_role;
-- Atomic counters shared across instances; global cap also protects against rotated IPs.
create or replace function public.consume_waitlist_limit(p_key text, p_limit integer)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare n integer; w timestamptz := date_trunc('hour', now());
begin
  if p_limit < 1 or p_key is null then return false; end if;
  insert into public.waitlist_rate_limits as r (key, window_start, hits)
    values (p_key, w, 1)
    on conflict (key, window_start) do update set hits = r.hits + 1
    where r.hits < p_limit
    returning hits into n;
  return coalesce(n <= p_limit, false);
end;
$$;
revoke execute on function public.consume_waitlist_limit(text, integer) from public, anon, authenticated;
grant execute on function public.consume_waitlist_limit(text, integer) to service_role;
