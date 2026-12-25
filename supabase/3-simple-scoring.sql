-- Sneaky Linkee: simpler scoring. Start at 1,000, minus 1 a second, minus 50 for each life lost (a hint costs one).
-- Replaces the score column, which is worked out again from the saved results. Nothing else changes.
begin;
alter table public.results drop column if exists score;
alter table public.results add column score integer not null generated always as
  (case when won then greatest(0, 1000 - seconds - 50 * (3 - lives)) else 0 end) stored;
create index if not exists results_day_score on public.results (day, score);
commit;
