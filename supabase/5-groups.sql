-- Sneaky Linkee: groups with their own leaderboard. Joining one takes an account; guests can't.
-- Run once in Supabase after schema.sql: SQL Editor > New query > paste > Run. It only adds things.
begin;

-- Names are trimmed by the functions below. Direction-changing characters could scramble the page around them
create function public.name_ok(name text, longest integer)
returns boolean language sql immutable set search_path = ''
as $$ select char_length(name) between 1 and longest and name !~ '[[:cntrl:]\u202A-\u202E\u2066-\u2069]' $$;

create table public.groups (
  id bigint generated always as identity primary key,
  name text not null check (public.name_ok(name, 30)),
  -- The code in the invite link. Anyone who has it can join
  code text not null unique default substr(replace(gen_random_uuid()::text, '-', ''), 1, 10),
  -- The all-time board counts from the day the group was made, so everyone starts level
  first_day integer not null
);

-- The member who has been in a group the longest runs it. If they leave, the next one takes over
create table public.group_members (
  id bigint generated always as identity primary key,
  group_id bigint not null references public.groups (id) on delete cascade,
  player uuid not null references auth.users (id) on delete cascade,
  -- Chosen by the player for this group
  name text not null check (public.name_ok(name, 20)),
  unique (group_id, player)
);
create index group_members_player on public.group_members (player);

-- Nobody can touch these tables directly, only through the functions below
alter table public.groups enable row level security;
alter table public.group_members enable row level security;
revoke all on public.groups, public.group_members from anon, authenticated;

-- A group goes away with its last member
create function public.drop_empty_group()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  delete from public.groups g where g.id = old.group_id
    and not exists (select 1 from public.group_members m where m.group_id = g.id);
  return null;
end $$;
create trigger group_emptied after delete on public.group_members
  for each row execute function public.drop_empty_group();

-- The player's id if they have an account. Stops with an error for guests, and for anyone in 20 groups already
create function public.group_player()
returns uuid language plpgsql security definer set search_path = ''
as $$
declare me uuid := auth.uid();
begin
  if not exists (select 1 from auth.users u where u.id = me and u.is_anonymous is not true) then raise exception 'need_account'; end if;
  perform pg_advisory_xact_lock(hashtextextended(me::text, 0));
  if (select count(*) from public.group_members m where m.player = me) >= 20 then raise exception 'too_many_groups'; end if;
  return me;
end $$;

create function public.tidy_name(name text)
returns text language sql immutable set search_path = ''
as $$ select btrim(regexp_replace(name, '\s+', ' ', 'g')) $$;

-- What someone holding an invite link sees before they join
create function public.group_info(invite text)
returns table (id bigint, name text, members integer, joined boolean)
language sql stable security definer set search_path = ''
as $$
  select g.id, g.name, count(*)::integer, coalesce(bool_or(m.player = auth.uid()), false)
  from public.groups g join public.group_members m on m.group_id = g.id
  where g.code = invite group by g.id;
$$;

create function public.create_group(group_name text, my_name text, puzzle_day integer)
returns bigint language plpgsql security definer set search_path = ''
as $$
declare
  me uuid := public.group_player();
  made bigint;
begin
  insert into public.groups (name, first_day) values (public.tidy_name(group_name),
    -- The player's own date, held to days it can be somewhere in the world
    greatest((now() at time zone 'utc' - interval '12 hours')::date - date '2026-12-22' + 1,
      least((now() at time zone 'utc' + interval '14 hours')::date - date '2026-12-22' + 1, puzzle_day)))
  returning groups.id into made;
  insert into public.group_members (group_id, player, name) values (made, me, public.tidy_name(my_name));
  return made;
end $$;

create function public.join_group(invite text, my_name text)
returns bigint language plpgsql security definer set search_path = ''
as $$
declare
  me uuid;
  found_id bigint;
begin
  -- One at a time for each group, so it can't go over its limit
  select g.id into found_id from public.groups g where g.code = invite for update;
  if found_id is null then raise exception 'no_group'; end if;
  if exists (select 1 from public.group_members m where m.group_id = found_id and m.player = auth.uid()) then return found_id; end if;
  me := public.group_player();
  if (select count(*) from public.group_members m where m.group_id = found_id) >= 50 then raise exception 'group_full'; end if;
  insert into public.group_members (group_id, player, name) values (found_id, me, public.tidy_name(my_name));
  return found_id;
end $$;

-- The groups the player is in
create function public.my_groups()
returns table (id bigint, name text, code text, members integer)
language sql stable security definer set search_path = ''
as $$
  select g.id, g.name, g.code, (select count(*)::integer from public.group_members x where x.group_id = g.id)
  from public.group_members m join public.groups g on g.id = m.group_id
  where m.player = auth.uid() order by m.id;
$$;

-- Everyone in a group and their points: today (null if not played), this week from Monday, and since the group began.
-- Only for members, and never gives out anyone's player id.
create function public.group_board(which bigint, puzzle_day integer)
returns table (member bigint, name text, me boolean, runs boolean, today integer, week bigint, total bigint)
language sql stable security definer set search_path = ''
as $$
  select m.id, m.name, m.player = auth.uid(), m.id = min(m.id) over (),
    s.today, s.week, s.total
  from public.group_members m
  join public.groups g on g.id = m.group_id
  cross join lateral (
    select max(r.score) filter (where r.day = puzzle_day) as today,
      -- Puzzle 7 was a Monday
      coalesce(sum(r.score) filter (where r.day >= puzzle_day - puzzle_day % 7), 0) as week,
      coalesce(sum(r.score) filter (where r.day >= g.first_day), 0) as total
    from public.results r where r.player = m.player and r.day <= puzzle_day
  ) s
  where m.group_id = which
    and exists (select 1 from public.group_members x where x.group_id = which and x.player = auth.uid());
$$;

create function public.leave_group(which bigint)
returns void language sql security definer set search_path = ''
as $$ delete from public.group_members m where m.group_id = which and m.player = auth.uid() $$;

-- Only for the member who runs the group. The invite link changes too, so the removed player can't use the old one
create function public.remove_member(which bigint)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare theirs bigint;
begin
  select m.group_id into theirs from public.group_members m where m.id = which;
  if auth.uid() is distinct from (select m.player from public.group_members m where m.group_id = theirs order by m.id limit 1)
    or auth.uid() is null then return false; end if;
  delete from public.group_members m where m.id = which and m.player <> auth.uid();
  if not found then return false; end if;
  update public.groups g set code = substr(replace(gen_random_uuid()::text, '-', ''), 1, 10) where g.id = theirs;
  return true;
end $$;

revoke all on function public.name_ok(text, integer), public.tidy_name(text), public.drop_empty_group(), public.group_player(),
  public.group_info(text), public.create_group(text, text, integer), public.join_group(text, text), public.my_groups(),
  public.group_board(bigint, integer), public.leave_group(bigint), public.remove_member(bigint) from public, anon, authenticated;
grant execute on function public.group_info(text) to anon, authenticated;
grant execute on function public.create_group(text, text, integer), public.join_group(text, text), public.my_groups(),
  public.group_board(bigint, integer), public.leave_group(bigint), public.remove_member(bigint) to authenticated;
commit;
