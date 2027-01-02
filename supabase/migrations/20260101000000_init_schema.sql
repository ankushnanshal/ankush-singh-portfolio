create extension if not exists "uuid-ossp";
create extension if not exists "moddatetime";

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null default 'viewer' check (role in ('admin', 'viewer')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default uuid_generate_v4(),
  slug text not null unique,
  title text not null,
  category text,
  description text,
  tech_stack text[] default '{}',
  github_url text,
  live_url text,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.project_media (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  media_type text not null check (media_type in ('image', 'video')),
  storage_path text not null,
  alt_text text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.experiences (
  id uuid primary key default uuid_generate_v4(),
  company text not null,
  role text not null,
  description text,
  start_date date,
  end_date date,
  is_current boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.skills (
  id uuid primary key default uuid_generate_v4(),
  category text not null,
  name text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.certifications (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  issuer text,
  issue_date date,
  credential_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.education (
  id uuid primary key default uuid_generate_v4(),
  institution text not null,
  degree text not null,
  field_of_study text,
  start_year integer,
  end_year integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.site_settings (
  id uuid primary key default uuid_generate_v4(),
  key text not null unique,
  value jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

create trigger handle_updated_at before update on public.profiles
  for each row execute procedure moddatetime(updated_at);
create trigger handle_updated_at before update on public.projects
  for each row execute procedure moddatetime(updated_at);
create trigger handle_updated_at before update on public.experiences
  for each row execute procedure moddatetime(updated_at);
create trigger handle_updated_at before update on public.education
  for each row execute procedure moddatetime(updated_at);
create trigger handle_updated_at before update on public.site_settings
  for each row execute procedure moddatetime(updated_at);