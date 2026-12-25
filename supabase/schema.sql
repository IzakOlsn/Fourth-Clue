-- Sneaky Linkee: finished games, one per player per day.
-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- Every player has a user id: a guest until they sign in, then the same id with their account attached.

create table public.results (
  player uuid not null default auth.uid() references auth.users (id) on delete cascade,
  day integer not null check (day >= 1),
  won boolean not null,
  lives smallint not null check (lives between 0 and 3),
  unanswered smallint not null check (unanswered between 0 and 4),
  -- Time on the clock
  seconds integer not null default 0 check (seconds between 0 and 86400),
  -- The score is worked out here, never taken from the player. Keep in step with public/logic.js
  score integer not null generated always as
    (case when won then greatest(0, 500 + 100 * lives + 50 * unanswered
      - least(seconds, 240) - greatest(seconds - 240, 0) / 8) else 0 end) stored,
  -- The finished board, so it can be shown on the player's other devices
  game jsonb not null check (jsonb_typeof(game) = 'object' and length(game::text) <= 2000),
  created_at timestamptz not null default now(),
  primary key (player, day),
  check (not won or lives >= 1)
);
create index results_day_score on public.results (day, score);

-- Players can add and read only their own results, and can never change them
alter table public.results enable row level security;
revoke all on public.results from anon, authenticated;
grant select on public.results to authenticated;
grant insert (day, won, lives, unanswered, seconds, game) on public.results to authenticated;

create policy "read own results" on public.results
  for select to authenticated using (player = (select auth.uid()));
-- No results for puzzles that haven't started anywhere in the world yet (day 1 is December 22, 2026)
create policy "add own results" on public.results
  for insert to authenticated with check (
    player = (select auth.uid())
    and day <= ((now() at time zone 'utc' + interval '14 hours')::date - date '2026-12-22') + 1
  );

-- How the signed-in player did against everyone else that day. Gives totals only, never anyone's results.
create function public.compare_scores(puzzle_day integer)
returns table (others bigint, beaten bigint, tied bigint)
language sql stable security definer set search_path = ''
as $$
  select count(*), count(*) filter (where r.score < me.score), count(*) filter (where r.score = me.score)
  from public.results me
  join public.results r on r.day = me.day and r.player <> me.player
  where me.player = auth.uid() and me.day = puzzle_day
$$;

-- Lets players delete their own account and everything saved with it
create function public.delete_my_account()
returns void
language sql security definer set search_path = ''
as $$ delete from auth.users where id = auth.uid() $$;

revoke all on function public.compare_scores(integer), public.delete_my_account() from public, anon;
grant execute on function public.compare_scores(integer), public.delete_my_account() to authenticated;
