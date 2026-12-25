-- Sneaky Linkee: time now costs points. Run once if schema.sql was run before December 25, 2026.
-- The score is worked out from the other columns, so replacing it loses nothing.
-- Results already saved have no time, so their scores stay the same.
begin;
alter table public.results
  add column if not exists seconds integer not null default 0 check (seconds between 0 and 86400);
alter table public.results drop column if exists score;
alter table public.results add column score integer not null generated always as
  (case when won then greatest(0, 500 + 100 * lives + 50 * unanswered
      - least(seconds, 240) - greatest(seconds - 240, 0) / 8) else 0 end) stored;
create index if not exists results_day_score on public.results (day, score);
grant insert (seconds) on public.results to authenticated;
commit;
