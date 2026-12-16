-- ============================================================
--  Lock the data to YOUR account (run AFTER supabase-schema.sql).
--
--  Before: anyone holding the public key (it is in every page's source)
--  could read, change or delete everything. After: only the account(s)
--  listed in app_owner can, and only while signed in (login.html).
--
--  Order:
--    1. Deploy the site with login.html / auth.js.
--    2. Open the site, "Create your account", confirm the email, sign in.
--    3. Put YOUR email below, then SQL Editor → New query → paste → Run.
--  Re-running is safe.
-- ============================================================

-- 1) who owns the data (no API access to this table at all)
create table if not exists app_owner (uid uuid primary key);
alter table app_owner enable row level security;
insert into app_owner (uid)
  select id from auth.users where email = 'YOUR-EMAIL@example.com'
  on conflict do nothing;

create or replace function public.is_owner() returns boolean
  language sql stable security definer set search_path = public
  as $$ select exists (select 1 from app_owner where uid = auth.uid()) $$;

-- 2) the data: the signed-in owner only
drop policy if exists "app_state rw" on app_state;
drop policy if exists "app_state owner" on app_state;
drop policy if exists "app_state server rows" on app_state;
create policy "app_state owner" on app_state for all to authenticated
  using (public.is_owner()) with check (public.is_owner());

-- The site's own server functions use the public key for three rows of their
-- own: the WHOOP connection and the Nova key (both encrypted on the server)
-- and the Apple Health drop-box the iPhone Shortcut posts to.
create policy "app_state server rows" on app_state for all to anon
  using (key in ('whoop-conn', 'nova-key', 'apple-health'))
  with check (key in ('whoop-conn', 'nova-key', 'apple-health'));

-- 3) progress photos: only the owner can list / upload / delete
--    (a photo still opens by its link: the bucket is public so <img> tags can
--    show them, but nobody else can list the bucket to find the links)
drop policy if exists "progress read"   on storage.objects;
create policy "progress read" on storage.objects for select to authenticated
  using (bucket_id = 'progress-photos' and public.is_owner());
drop policy if exists "progress write"  on storage.objects;
drop policy if exists "progress delete" on storage.objects;
create policy "progress write"  on storage.objects for insert to authenticated
  with check (bucket_id = 'progress-photos' and public.is_owner());
create policy "progress delete" on storage.objects for delete to authenticated
  using (bucket_id = 'progress-photos' and public.is_owner());

-- Check: this should list your account.
select u.email from app_owner o join auth.users u on u.id = o.uid;
