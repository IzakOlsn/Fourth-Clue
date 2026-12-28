-- Sneaky Linkee: invite a friend, and when they finish a game you both unlock a past puzzle.
-- Run once in Supabase after schema.sql: SQL Editor > New query > paste > Run. It only adds things.
begin;

-- The private code in each player's shared links
create table public.invites (
  player uuid primary key references auth.users (id) on delete cascade,
  code text not null unique default substr(replace(gen_random_uuid()::text, '-', ''), 1, 10),
  created_at timestamptz not null default now()
);

-- One row for each pair of friends. It is worth one past puzzle to each of them.
-- If one of them deletes their account, the other keeps what they earned.
create table public.referrals (
  id bigint generated always as identity primary key,
  inviter uuid references auth.users (id) on delete set null,
  friend uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  check (inviter <> friend)
);
-- Two people count once, whoever sent the link
create unique index referrals_pair on public.referrals (least(inviter, friend), greatest(inviter, friend))
  where inviter is not null and friend is not null;
create index referrals_inviter on public.referrals (inviter);
create index referrals_friend on public.referrals (friend);

-- Past puzzles each player has unlocked
create table public.unlocked (
  player uuid not null references auth.users (id) on delete cascade,
  day integer not null check (day >= 1),
  created_at timestamptz not null default now(),
  primary key (player, day)
);

-- Nobody can touch these tables directly, only through the functions below
alter table public.invites enable row level security;
alter table public.referrals enable row level security;
alter table public.unlocked enable row level security;
revoke all on public.invites, public.referrals, public.unlocked from anon, authenticated;

-- The player's own code, how many past puzzles they have earned, and which they have unlocked
create function public.my_unlocks()
returns table (code text, earned integer, days integer[])
language sql volatile security definer set search_path = ''
as $$
  insert into public.invites (player) select auth.uid() where auth.uid() is not null on conflict do nothing;
  select i.code,
    (select count(*)::integer from public.referrals r where i.player in (r.inviter, r.friend)),
    array(select u.day from public.unlocked u where u.player = i.player order by u.day)
  from public.invites i where i.player = auth.uid();
$$;

-- Called by the friend once they have finished a game. True if it unlocked something.
create function public.claim_invite(invite text)
returns boolean
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.referrals (inviter, friend)
  select i.player, auth.uid() from public.invites i
  where i.code = invite and i.player <> auth.uid()
    and exists (select 1 from public.results r where r.player = auth.uid() and r.created_at > now() - interval '7 days')
  on conflict do nothing;
  return found;
end $$;

-- Spends one unlock on a past puzzle. True if the puzzle is now open.
create function public.unlock_past(puzzle_day integer)
returns boolean
language plpgsql security definer set search_path = ''
as $$
begin
  -- One at a time for each player, so two quick taps can't spend the same unlock
  perform 1 from public.invites i where i.player = auth.uid() for update;
  if not found then return false; end if;
  if exists (select 1 from public.unlocked u where u.player = auth.uid() and u.day = puzzle_day) then return true; end if;
  if puzzle_day is null or puzzle_day < 1
    or puzzle_day > ((now() at time zone 'utc' + interval '14 hours')::date - date '2026-12-22') then return false; end if;
  if (select count(*) from public.referrals r where auth.uid() in (r.inviter, r.friend))
    <= (select count(*) from public.unlocked u where u.player = auth.uid()) then return false; end if;
  insert into public.unlocked (player, day) values (auth.uid(), puzzle_day);
  return true;
end $$;

revoke all on function public.my_unlocks(), public.claim_invite(text), public.unlock_past(integer) from public, anon;
grant execute on function public.my_unlocks(), public.claim_invite(text), public.unlock_past(integer) to authenticated;
commit;
