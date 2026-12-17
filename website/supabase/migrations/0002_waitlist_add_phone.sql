-- Add phone number to the waitlist table.
--
-- New rows must include a phone (6–20 chars). To keep the migration safe on a
-- table that may already hold rows, the column is added nullable + backfilled,
-- then the NOT NULL + length CHECK are applied. If the table is empty you can
-- collapse this into a single `add column ... not null check (...)`.

alter table public.waitlist
  add column if not exists phone text;

-- Backfill any pre-existing rows with a placeholder that satisfies the length
-- check below so NOT NULL can be enforced. Review/clean these rows afterward.
update public.waitlist
  set phone = '000000'
  where phone is null;

alter table public.waitlist
  alter column phone set not null;

alter table public.waitlist
  add constraint waitlist_phone_len_check
  check (char_length(phone) between 6 and 20);
