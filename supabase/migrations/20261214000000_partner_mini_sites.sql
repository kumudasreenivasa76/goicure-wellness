-- Partner mini sites: one public link page per partner (like a link-in-bio page).
create table if not exists public.partner_mini_sites (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references auth.users (id) on delete cascade,
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,48}[a-z0-9]$'),
  data jsonb not null default '{}'::jsonb,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.partner_mini_sites enable row level security;

create policy "Anyone can read published mini sites"
  on public.partner_mini_sites for select
  using (published = true);

create policy "Owners can read their mini site"
  on public.partner_mini_sites for select
  using (auth.uid() = owner_id);

create policy "Owners can create their mini site"
  on public.partner_mini_sites for insert
  with check (auth.uid() = owner_id);

create policy "Owners can update their mini site"
  on public.partner_mini_sites for update
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create policy "Owners can delete their mini site"
  on public.partner_mini_sites for delete
  using (auth.uid() = owner_id);
