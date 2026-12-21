-- PERSONAL LIBRARY — Esquema Supabase (PostgreSQL + Row Level Security)
-- Ejecuta este archivo completo en el SQL Editor de tu proyecto Supabase.

-- 1. Perfil del usuario (nombre de bienvenida)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  avatar_url text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Trigger automático para crear perfil al registrarse (Email o Google)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, email, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)),
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Biblioteca completa sincronizada por cuenta (libros, sesiones, diario, compras, metas, preferencias)
create table if not exists public.user_libraries (
  user_id uuid primary key references auth.users (id) on delete cascade,
  schema_version integer not null default 1,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_libraries enable row level security;

create policy "Users can read own library"
  on public.user_libraries for select
  using (auth.uid() = user_id);

create policy "Users can insert own library"
  on public.user_libraries for insert
  with check (auth.uid() = user_id);

create policy "Users can update own library"
  on public.user_libraries for update
  using (auth.uid() = user_id);

create policy "Users can delete own library"
  on public.user_libraries for delete
  using (auth.uid() = user_id);
