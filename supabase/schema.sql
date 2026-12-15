-- =========================================================
-- Viology Music Course — Supabase Initial Schema
-- Jalankan di Supabase Dashboard -> SQL Editor
-- =========================================================

-- 1. Enum role pengguna
create type public.user_role as enum ('super_admin', 'admin', 'student_parent');

-- 2. Tabel profiles (terhubung ke auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  phone text,
  role public.user_role not null default 'student_parent',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Row Level Security (RLS)
alter table public.profiles enable row level security;

-- User dapat melihat & mengedit profil sendiri
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Super Admin & Admin dapat melihat semua profil
create policy "Admins can view all profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('super_admin', 'admin')
    )
  );

-- Hanya Super Admin yang dapat mengubah role user lain
create policy "Super Admin can update any profile"
  on public.profiles for update
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'super_admin'
    )
  );

-- 4. Otomatis buat baris di profiles saat user baru dibuat di Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce((new.raw_user_meta_data ->> 'role')::public.user_role, 'student_parent')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
