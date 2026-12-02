-- ============================================================
-- Shubha Pelli Matrimony — Supabase Schema, RLS & Storage Setup
-- Hardened for Supabase Postgres & Storage best practices
-- ============================================================

-- 1. Super Admin allowlist table
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;
grant usage on schema public to anon, authenticated, service_role;
grant select on public.admins to authenticated;
grant all on table public.admins to service_role;

drop policy if exists "Users can check own admin status" on public.admins;
create policy "Users can check own admin status"
  on public.admins
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- 2. Matrimony Profiles table
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  gender text not null check (gender in ('male', 'female')),
  photo_url text not null,
  name text not null check (char_length(trim(name)) between 2 and 100),
  age integer not null check (age between 18 and 99),
  caste text not null check (char_length(trim(caste)) between 2 and 80),
  contact_number text not null check (char_length(trim(contact_number)) between 7 and 20),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_created_at_desc
  on public.profiles (created_at desc);

-- Automatically refresh updated_at on updates (fixed search_path)
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.set_updated_at();

alter table public.profiles enable row level security;
grant select on public.profiles to anon, authenticated;
grant insert, update, delete on public.profiles to authenticated;
grant all on table public.profiles to service_role;

-- Public visitors can only READ published profiles
drop policy if exists "Public can read profiles" on public.profiles;
create policy "Public can read profiles"
  on public.profiles
  for select
  to anon, authenticated
  using (true);

-- Only Super Admins can INSERT, UPDATE, or DELETE profiles
drop policy if exists "Super Admin can insert profiles" on public.profiles;
create policy "Super Admin can insert profiles"
  on public.profiles
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.admins a
      where a.user_id = (select auth.uid())
    )
  );

drop policy if exists "Super Admin can update profiles" on public.profiles;
create policy "Super Admin can update profiles"
  on public.profiles
  for update
  to authenticated
  using (
    exists (
      select 1 from public.admins a
      where a.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admins a
      where a.user_id = (select auth.uid())
    )
  );

drop policy if exists "Super Admin can delete profiles" on public.profiles;
create policy "Super Admin can delete profiles"
  on public.profiles
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.admins a
      where a.user_id = (select auth.uid())
    )
  );

-- 3. Enable Realtime updates for profiles
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'profiles'
  ) then
    alter publication supabase_realtime add table public.profiles;
  end if;
end $$;

-- 4. Storage Bucket & Security Policies for profile photos
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'profile-photos',
  'profile-photos',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
set public = true,
    file_size_limit = 5242880,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

drop policy if exists "Public can view profile photos" on storage.objects;
create policy "Public can view profile photos"
  on storage.objects
  for select
  to public
  using (bucket_id = 'profile-photos');

drop policy if exists "Super Admin can upload profile photos" on storage.objects;
create policy "Super Admin can upload profile photos"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'profile-photos'
    and exists (
      select 1 from public.admins a
      where a.user_id = (select auth.uid())
    )
  );

drop policy if exists "Super Admin can update profile photos" on storage.objects;
create policy "Super Admin can update profile photos"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'profile-photos'
    and exists (
      select 1 from public.admins a
      where a.user_id = (select auth.uid())
    )
  );

drop policy if exists "Super Admin can delete profile photos" on storage.objects;
create policy "Super Admin can delete profile photos"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'profile-photos'
    and exists (
      select 1 from public.admins a
      where a.user_id = (select auth.uid())
    )
  );
