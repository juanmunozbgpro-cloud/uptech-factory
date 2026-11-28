-- Base multitenant: organizaciones, membresías y un recurso de ejemplo (projects).
-- Patrón: toda tabla de negocio lleva org_id y RLS basada en is_org_member().

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  created_at timestamptz not null default now()
);

create type public.org_role as enum ('owner', 'admin', 'member');

create table public.memberships (
  org_id uuid not null references public.organizations (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role public.org_role not null default 'member',
  created_at timestamptz not null default now(),
  primary key (org_id, user_id)
);
create index memberships_user_id_idx on public.memberships (user_id);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  created_by uuid not null default auth.uid() references auth.users (id),
  created_at timestamptz not null default now()
);
create index projects_org_id_idx on public.projects (org_id);

-- Helpers. security definer para evitar recursión de RLS sobre memberships.
create function public.is_org_member(target_org uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.memberships m
    where m.org_id = target_org and m.user_id = (select auth.uid())
  );
$$;

create function public.has_org_role(target_org uuid, roles public.org_role[])
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.memberships m
    where m.org_id = target_org and m.user_id = (select auth.uid()) and m.role = any (roles)
  );
$$;

-- Crear organización: única vía de alta, deja al creador como owner.
create function public.create_organization(org_name text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare new_id uuid;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  insert into public.organizations (name) values (org_name) returning id into new_id;
  insert into public.memberships (org_id, user_id, role) values (new_id, auth.uid(), 'owner');
  return new_id;
end;
$$;

revoke execute on function public.create_organization(text) from public, anon;
grant execute on function public.create_organization(text) to authenticated;

-- RLS en todas las tablas (la prueba rls.test.sql falla si alguna queda sin RLS).
alter table public.organizations enable row level security;
alter table public.memberships enable row level security;
alter table public.projects enable row level security;

create policy "members read their orgs" on public.organizations
  for select to authenticated using (public.is_org_member(id));
create policy "admins update their orgs" on public.organizations
  for update to authenticated using (public.has_org_role(id, array['owner','admin']::public.org_role[]));

create policy "members read memberships of their orgs" on public.memberships
  for select to authenticated using (public.is_org_member(org_id));
create policy "admins manage memberships" on public.memberships
  for all to authenticated
  using (public.has_org_role(org_id, array['owner','admin']::public.org_role[]))
  with check (public.has_org_role(org_id, array['owner','admin']::public.org_role[]));

create policy "members read projects" on public.projects
  for select to authenticated using (public.is_org_member(org_id));
create policy "members create projects" on public.projects
  for insert to authenticated with check (public.is_org_member(org_id) and created_by = (select auth.uid()));
create policy "members update projects" on public.projects
  for update to authenticated using (public.is_org_member(org_id)) with check (public.is_org_member(org_id));
create policy "admins delete projects" on public.projects
  for delete to authenticated using (public.has_org_role(org_id, array['owner','admin']::public.org_role[]));
