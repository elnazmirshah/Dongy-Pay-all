-- Schedule daily through the database scheduler, after reviewing permissions.
delete from public.waitlist_rate_limits where window_start < now() - interval '24 hours';
