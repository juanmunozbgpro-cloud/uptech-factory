-- Pruebas de aislamiento entre tenants. Se ejecutan con `npm run test:db` (supabase test db).
begin;
create extension if not exists pgtap with schema extensions;
select plan(9);

-- 1. Ninguna tabla de public sin RLS.
select is(
  (select count(*)::int from pg_tables where schemaname = 'public' and not rowsecurity),
  0,
  'todas las tablas de public tienen RLS activada'
);

-- Dos usuarios, cada uno con su organización.
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'a@test.local'),
  ('00000000-0000-0000-0000-00000000000b', 'b@test.local');

set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated"}';
select public.create_organization('Org A') as org_a \gset
insert into public.projects (org_id, name) values (:'org_a', 'Proyecto A');

set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000b","role":"authenticated"}';
select public.create_organization('Org B') as org_b \gset

-- 2-4. B no ve nada de A.
select is((select count(*)::int from public.organizations where id = :'org_a'), 0, 'B no ve la organización de A');
select is((select count(*)::int from public.projects where org_id = :'org_a'), 0, 'B no ve los proyectos de A');
select is((select count(*)::int from public.memberships where org_id = :'org_a'), 0, 'B no ve las membresías de A');

-- 5. B no puede crear proyectos en A.
select throws_ok(
  format('insert into public.projects (org_id, name) values (%L, %L)', :'org_a', 'intruso'),
  '42501', null, 'B no puede insertar en la organización de A'
);

-- 6. B no puede hacerse miembro de A.
select throws_ok(
  format('insert into public.memberships (org_id, user_id) values (%L, %L)', :'org_a', '00000000-0000-0000-0000-00000000000b'),
  '42501', null, 'B no puede unirse a la organización de A'
);

-- 7-8. B intenta modificar y borrar el proyecto de A: se comprueba el DATO, no solo la respuesta.
update public.projects set name = 'hackeado' where org_id = :'org_a';
delete from public.projects where org_id = :'org_a';
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated"}';
select is((select name from public.projects where org_id = :'org_a'), 'Proyecto A', 'B no pudo cambiar el proyecto de A');
select is((select count(*)::int from public.projects where org_id = :'org_a'), 1, 'B no pudo borrar el proyecto de A');

-- 9. Anónimo no ve nada.
set local role anon;
select is((select count(*)::int from public.projects), 0, 'anon no ve proyectos');

select * from finish();
rollback;
