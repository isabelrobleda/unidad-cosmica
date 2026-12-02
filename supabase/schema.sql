-- Unidad Cósmica · esquema inicial
-- Pegar completo en Supabase → SQL Editor → Run.

-- 1) Perfiles: uno por usuario de auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  role text not null default 'aprendiz' check (role in ('aprendiz', 'instructor', 'maestro', 'admin')),
  created_at timestamptz not null default now()
);

-- Crear el perfil automáticamente al registrarse
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2) Catálogo: cursos (series, formaciones, retiros, videos, biblioteca) y sus capítulos
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  kind text not null check (kind in ('serie', 'formacion', 'retiro', 'video', 'biblioteca')),
  modality text not null default 'streaming' check (modality in ('streaming', 'en vivo', 'presencial')),
  summary text,
  image_url text,
  instructor text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  position int not null,
  title text not null,
  minutes int,
  video_url text,           -- se llenará cuando elijamos proveedor de video
  unique (course_id, position)
);

-- 3) Inscripciones y progreso por usuario ("Continúa donde te quedaste", "Mi lista")
create table if not exists public.enrollments (
  user_id uuid references auth.users(id) on delete cascade,
  course_id uuid references public.courses(id) on delete cascade,
  in_my_list boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (user_id, course_id)
);

create table if not exists public.lesson_progress (
  user_id uuid references auth.users(id) on delete cascade,
  lesson_id uuid references public.lessons(id) on delete cascade,
  seconds_watched int not null default 0,
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

-- 4) Seguridad (Row Level Security)
alter table public.profiles        enable row level security;
alter table public.courses         enable row level security;
alter table public.lessons         enable row level security;
alter table public.enrollments     enable row level security;
alter table public.lesson_progress enable row level security;

drop policy if exists "perfil propio: leer" on public.profiles;
create policy "perfil propio: leer" on public.profiles for select using (auth.uid() = id);
drop policy if exists "perfil propio: editar" on public.profiles;
create policy "perfil propio: editar" on public.profiles for update using (auth.uid() = id);

drop policy if exists "catálogo publicado visible" on public.courses;
create policy "catálogo publicado visible" on public.courses for select to authenticated using (published);
drop policy if exists "capítulos visibles" on public.lessons;
create policy "capítulos visibles" on public.lessons for select to authenticated
  using (exists (select 1 from public.courses c where c.id = course_id and c.published));

drop policy if exists "mis inscripciones" on public.enrollments;
create policy "mis inscripciones" on public.enrollments for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "mi progreso" on public.lesson_progress;
create policy "mi progreso" on public.lesson_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
