-- Run this whole file once in Supabase: SQL Editor > New query > Run.
create extension if not exists pgcrypto;

-- 1) Who is an admin (only people listed here can write anything)
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create or replace function public.is_admin() returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- 2) Blog posts
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text not null default '',
  content text not null default '',             -- Markdown
  meta_title text,
  meta_description text,
  target_keywords text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft','published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists posts_status_pub_idx on public.posts (status, published_at desc);

-- 3) Keyword research tracker (admin only)
create table if not exists public.keywords (
  id uuid primary key default gen_random_uuid(),
  keyword text unique not null,
  monthly_volume int,
  difficulty int,
  intent text default 'informational',
  target_url text,
  status text not null default 'to validate' check (status in ('to validate','planned','writing','published','skip')),
  created_at timestamptz not null default now()
);

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists posts_touch on public.posts;
create trigger posts_touch before update on public.posts for each row execute function public.touch_updated_at();

-- 4) Row Level Security
alter table public.admins   enable row level security;
alter table public.posts    enable row level security;
alter table public.keywords enable row level security;

drop policy if exists "admins read self" on public.admins;
create policy "admins read self" on public.admins for select to authenticated using (user_id = auth.uid());

drop policy if exists "public reads published" on public.posts;
create policy "public reads published" on public.posts for select to anon, authenticated using (status = 'published');

drop policy if exists "admin manages posts" on public.posts;
create policy "admin manages posts" on public.posts for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin manages keywords" on public.keywords;
create policy "admin manages keywords" on public.keywords for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 5) Starter keyword ideas. Volumes are NOT verified: check them in Search Console / OpenSEO first.
insert into public.keywords (keyword, intent, target_url, status) values
 ('what do i need on my final to get a b', 'calculator', '/final-grade-calculator', 'to validate'),
 ('what grade do i need on my final to keep an a', 'calculator', '/final-grade-calculator', 'to validate'),
 ('final grade calculator with weighted categories', 'calculator', '/final-grade-calculator', 'to validate'),
 ('can i still pass if i get a zero on the final', 'informational', '/blog', 'to validate'),
 ('how to calculate weighted grade with categories', 'informational', '/weighted-grade-calculator', 'to validate'),
 ('weighted grade calculator for syllabus percentages', 'calculator', '/weighted-grade-calculator', 'to validate'),
 ('what grade do i need on the final to get 90 in the class', 'calculator', '/final-grade-calculator', 'to validate'),
 ('cumulative gpa calculator with previous credits', 'calculator', '/gpa-calculator', 'to validate'),
 ('semester gpa calculator with credit hours', 'calculator', '/gpa-calculator', 'to validate'),
 ('how to raise gpa from 3.0 to 3.5', 'informational', '/blog', 'to validate'),
 ('what is a good gpa in college', 'informational', '/blog', 'to validate'),
 ('weighted vs unweighted gpa difference', 'informational', '/blog', 'to validate')
on conflict (keyword) do nothing;

-- 6) AFTER you create your own user (Authentication > Users > Add user), make yourself admin:
-- insert into public.admins (user_id) select id from auth.users where email = 'YOUR-EMAIL@example.com';
