-- Run this AFTER creating your dashboard user in Authentication > Users.
-- Replace the email in the first line with that user's email, then press Run.
with u as (select id from auth.users where lower(email) = lower('PUT-YOUR-ADMIN-EMAIL-HERE'))
insert into public.admins (auth_id) select id from u on conflict do nothing;

-- the dashboard account should not appear as a student
delete from public.events where sid in (select id from public.students where auth_id in (select auth_id from public.admins));
delete from public.notes where data->>'sid' in (select id from public.students where auth_id in (select auth_id from public.admins));
delete from public.students where auth_id in (select auth_id from public.admins);

select u.email as admin_email from public.admins a join auth.users u on u.id = a.auth_id;
