create extension if not exists pgcrypto with schema extensions;

create type public.wedding_status as enum ('planning','confirmed','completed','cancelled');
create type public.guest_side as enum ('partner_one','partner_two','both');

create table public.weddings (
  id uuid primary key default gen_random_uuid(),
  planner_id uuid not null default auth.uid(),
  partner_one text not null,
  partner_two text not null,
  wedding_date date,
  venue_name text,
  venue_address text,
  venue_map_url text,
  status public.wedding_status not null default 'planning',
  created_at timestamptz not null default now()
);
create index weddings_planner_idx on public.weddings (planner_id, created_at desc);

create table public.guests (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references public.weddings(id) on delete cascade,
  full_name text not null,
  email text,
  phone text,
  household text,
  side public.guest_side not null default 'both',
  plus_ones int not null default 0,
  dietary text,
  created_at timestamptz not null default now()
);
create index guests_wedding_idx on public.guests (wedding_id, created_at);

create table public.invitations (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references public.weddings(id) on delete cascade,
  template_key text not null default 'envelope',
  slug text not null unique,
  content jsonb not null default '{}'::jsonb,
  published boolean not null default false,
  created_at timestamptz not null default now()
);
create index invitations_wedding_idx on public.invitations (wedding_id);

create table public.invitation_guests (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  guest_id uuid not null references public.guests(id) on delete cascade,
  token text not null unique default encode(extensions.gen_random_bytes(12),'hex'),
  opened_at timestamptz,
  unique (invitation_id, guest_id)
);
create index invitation_guests_guest_idx on public.invitation_guests (guest_id);

create table public.rsvps (
  id uuid primary key default gen_random_uuid(),
  guest_id uuid not null unique references public.guests(id) on delete cascade,
  attending boolean,
  party_size int,
  meal_choice text,
  message text,
  responded_at timestamptz not null default now()
);

grant select, insert, update, delete on public.weddings, public.guests, public.invitations, public.invitation_guests, public.rsvps to authenticated;

alter table public.weddings enable row level security;
alter table public.guests enable row level security;
alter table public.invitations enable row level security;
alter table public.invitation_guests enable row level security;
alter table public.rsvps enable row level security;

create policy "own weddings" on public.weddings for all to authenticated
  using (planner_id = (select auth.uid())) with check (planner_id = (select auth.uid()));

create policy "own guests" on public.guests for all to authenticated
  using (wedding_id in (select id from public.weddings where planner_id = (select auth.uid())))
  with check (wedding_id in (select id from public.weddings where planner_id = (select auth.uid())));

create policy "own invitations" on public.invitations for all to authenticated
  using (wedding_id in (select id from public.weddings where planner_id = (select auth.uid())))
  with check (wedding_id in (select id from public.weddings where planner_id = (select auth.uid())));

create policy "own invitation guests" on public.invitation_guests for all to authenticated
  using (invitation_id in (select i.id from public.invitations i join public.weddings w on w.id = i.wedding_id where w.planner_id = (select auth.uid())))
  with check (invitation_id in (select i.id from public.invitations i join public.weddings w on w.id = i.wedding_id where w.planner_id = (select auth.uid())));

create policy "own rsvps" on public.rsvps for all to authenticated
  using (guest_id in (select g.id from public.guests g join public.weddings w on w.id = g.wedding_id where w.planner_id = (select auth.uid())))
  with check (guest_id in (select g.id from public.guests g join public.weddings w on w.id = g.wedding_id where w.planner_id = (select auth.uid())));

create or replace function public.get_public_invitation(p_slug text, p_token text default null)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_inv public.invitations;
  v_w public.weddings;
  v_ig public.invitation_guests;
  v_guest jsonb := null;
  v_rsvp jsonb := null;
begin
  select * into v_inv from public.invitations where slug = p_slug and published;
  if not found then return null; end if;
  select * into v_w from public.weddings where id = v_inv.wedding_id;

  if p_token is not null then
    select * into v_ig from public.invitation_guests where invitation_id = v_inv.id and token = p_token;
    if found then
      update public.invitation_guests set opened_at = coalesce(opened_at, now()) where id = v_ig.id;
      select jsonb_build_object('full_name', g.full_name, 'plus_ones', g.plus_ones) into v_guest
        from public.guests g where g.id = v_ig.guest_id;
      select jsonb_build_object('attending', r.attending, 'party_size', r.party_size, 'meal_choice', r.meal_choice,
        'message', r.message, 'responded_at', r.responded_at) into v_rsvp
        from public.rsvps r where r.guest_id = v_ig.guest_id;
    end if;
  end if;

  return jsonb_build_object(
    'template_key', v_inv.template_key,
    'content', v_inv.content,
    'partner_one', v_w.partner_one,
    'partner_two', v_w.partner_two,
    'wedding_date', v_w.wedding_date,
    'venue_name', v_w.venue_name,
    'venue_address', v_w.venue_address,
    'venue_map_url', v_w.venue_map_url,
    'guest', v_guest,
    'rsvp', v_rsvp
  );
end;
$$;

create or replace function public.submit_rsvp(p_slug text, p_token text, p_attending boolean, p_party_size int, p_meal text, p_message text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_guest_id uuid;
  v_plus int;
begin
  select ig.guest_id, g.plus_ones into v_guest_id, v_plus
    from public.invitation_guests ig
    join public.invitations i on i.id = ig.invitation_id
    join public.guests g on g.id = ig.guest_id
   where i.slug = p_slug and i.published and ig.token = p_token;
  if v_guest_id is null then
    raise exception 'Invalid invitation link';
  end if;
  if p_attending and (p_party_size is null or p_party_size < 1 or p_party_size > v_plus + 1) then
    raise exception 'Party size must be between 1 and %', v_plus + 1;
  end if;

  insert into public.rsvps (guest_id, attending, party_size, meal_choice, message, responded_at)
  values (v_guest_id, p_attending, case when p_attending then p_party_size else 0 end, left(p_meal, 200), left(p_message, 2000), now())
  on conflict (guest_id) do update set attending = excluded.attending, party_size = excluded.party_size,
    meal_choice = excluded.meal_choice, message = excluded.message, responded_at = now();

  return jsonb_build_object('ok', true);
end;
$$;

revoke execute on function public.get_public_invitation(text, text) from public;
revoke execute on function public.submit_rsvp(text, text, boolean, int, text, text) from public;
grant execute on function public.get_public_invitation(text, text) to anon, authenticated, service_role;
grant execute on function public.submit_rsvp(text, text, boolean, int, text, text) to anon, authenticated, service_role;