-- Run this entire file in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.stores (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  slug text not null unique,
  page jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint stores_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

create index if not exists stores_owner_id_idx on public.stores(owner_id);
create index if not exists stores_slug_idx on public.stores(slug);
alter table public.stores enable row level security;

drop policy if exists "Owners can read their stores" on public.stores;
create policy "Owners can read their stores" on public.stores for select to authenticated using (auth.uid() = owner_id);
drop policy if exists "Anyone can read published stores" on public.stores;
create policy "Anyone can read published stores" on public.stores for select to anon, authenticated using (page->>'published' = 'true');
drop policy if exists "Owners can create stores" on public.stores;
create policy "Owners can create stores" on public.stores for insert to authenticated with check (auth.uid() = owner_id);
drop policy if exists "Owners can update stores" on public.stores;
create policy "Owners can update stores" on public.stores for update to authenticated using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
drop policy if exists "Owners can delete stores" on public.stores;
create policy "Owners can delete stores" on public.stores for delete to authenticated using (auth.uid() = owner_id);

-- Public image bucket. Uploads are scoped to a user's own folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-assets', 'site-assets', true, 10485760, array['image/png','image/jpeg','image/webp','image/gif'])
on conflict (id) do nothing;
drop policy if exists "Users upload to own site folder" on storage.objects;
create policy "Users upload to own site folder" on storage.objects for insert to authenticated with check (bucket_id = 'site-assets' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "Public can view site assets" on storage.objects;
create policy "Public can view site assets" on storage.objects for select to anon, authenticated using (bucket_id = 'site-assets');
drop policy if exists "Users delete own site assets" on storage.objects;
create policy "Users delete own site assets" on storage.objects for delete to authenticated using (bucket_id = 'site-assets' and (storage.foldername(name))[1] = auth.uid()::text);
