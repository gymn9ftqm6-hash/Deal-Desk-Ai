create extension if not exists "pgcrypto";

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  brokerage text,
  role text,
  created_at timestamptz not null default now()
);

create table if not exists public.deals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  property_address text not null,
  deal_type text not null,
  side text not null,
  status text not null default 'active',
  purchase_price numeric(12, 2),
  deposit_amount numeric(12, 2),
  offer_date date,
  subject_removal_date date,
  completion_date date,
  possession_date date,
  adjustment_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.deal_parties (
  id uuid primary key default gen_random_uuid(),
  deal_id uuid not null references public.deals(id) on delete cascade,
  role text not null,
  name text not null,
  email text,
  phone text
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  deal_id uuid not null references public.deals(id) on delete cascade,
  file_name text not null,
  file_type text not null,
  storage_path text not null,
  extracted_text text,
  uploaded_at timestamptz not null default now()
);

create table if not exists public.ai_reviews (
  id uuid primary key default gen_random_uuid(),
  deal_id uuid not null references public.deals(id) on delete cascade,
  document_id uuid references public.documents(id) on delete set null,
  severity text not null check (severity in ('low', 'medium', 'high')),
  issue text not null,
  why_it_matters text not null,
  suggested_next_step text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  deal_id uuid not null references public.deals(id) on delete cascade,
  title text not null,
  description text,
  task_kind text not null default 'checklist' check (task_kind in ('checklist', 'timeline')),
  due_date timestamptz,
  status text not null default 'upcoming',
  priority text not null default 'medium',
  created_at timestamptz not null default now()
);

create table if not exists public.email_drafts (
  id uuid primary key default gen_random_uuid(),
  deal_id uuid not null references public.deals(id) on delete cascade,
  template_type text not null,
  subject text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create index if not exists deals_user_id_idx on public.deals(user_id);
create index if not exists deal_parties_deal_id_idx on public.deal_parties(deal_id);
create index if not exists documents_deal_id_idx on public.documents(deal_id);
create index if not exists ai_reviews_deal_id_idx on public.ai_reviews(deal_id);
create index if not exists tasks_deal_id_idx on public.tasks(deal_id);
create index if not exists email_drafts_deal_id_idx on public.email_drafts(deal_id);
create index if not exists documents_storage_path_idx on public.documents(storage_path);

insert into storage.buckets (id, name, public)
values ('deal-documents', 'deal-documents', false)
on conflict (id) do nothing;

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists deals_set_updated_at on public.deals;
create trigger deals_set_updated_at
before update on public.deals
for each row
execute function public.set_updated_at();

alter table public.users enable row level security;
alter table public.deals enable row level security;
alter table public.deal_parties enable row level security;
alter table public.documents enable row level security;
alter table public.ai_reviews enable row level security;
alter table public.tasks enable row level security;
alter table public.email_drafts enable row level security;

drop policy if exists "users can view own profile" on public.users;
create policy "users can view own profile"
on public.users for select
using (auth.uid() = id);

drop policy if exists "users can update own profile" on public.users;
create policy "users can update own profile"
on public.users for update
using (auth.uid() = id);

drop policy if exists "users can insert own profile" on public.users;
create policy "users can insert own profile"
on public.users for insert
with check (auth.uid() = id);

drop policy if exists "users can manage own deals" on public.deals;
create policy "users can manage own deals"
on public.deals for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "users can manage parties on own deals" on public.deal_parties;
create policy "users can manage parties on own deals"
on public.deal_parties for all
using (
  exists (
    select 1 from public.deals
    where deals.id = deal_parties.deal_id
      and deals.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.deals
    where deals.id = deal_parties.deal_id
      and deals.user_id = auth.uid()
  )
);

drop policy if exists "users can manage documents on own deals" on public.documents;
create policy "users can manage documents on own deals"
on public.documents for all
using (
  exists (
    select 1 from public.deals
    where deals.id = documents.deal_id
      and deals.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.deals
    where deals.id = documents.deal_id
      and deals.user_id = auth.uid()
  )
);

drop policy if exists "users can manage reviews on own deals" on public.ai_reviews;
create policy "users can manage reviews on own deals"
on public.ai_reviews for all
using (
  exists (
    select 1 from public.deals
    where deals.id = ai_reviews.deal_id
      and deals.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.deals
    where deals.id = ai_reviews.deal_id
      and deals.user_id = auth.uid()
  )
);

drop policy if exists "users can manage tasks on own deals" on public.tasks;
create policy "users can manage tasks on own deals"
on public.tasks for all
using (
  exists (
    select 1 from public.deals
    where deals.id = tasks.deal_id
      and deals.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.deals
    where deals.id = tasks.deal_id
      and deals.user_id = auth.uid()
  )
);

drop policy if exists "users can manage email drafts on own deals" on public.email_drafts;
create policy "users can manage email drafts on own deals"
on public.email_drafts for all
using (
  exists (
    select 1 from public.deals
    where deals.id = email_drafts.deal_id
      and deals.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.deals
    where deals.id = email_drafts.deal_id
      and deals.user_id = auth.uid()
  )
);

drop policy if exists "users can upload own deal documents" on storage.objects;
create policy "users can upload own deal documents"
on storage.objects for insert
with check (
  bucket_id = 'deal-documents'
  and exists (
    select 1 from public.deals
    where deals.id::text = split_part(name, '/', 1)
      and deals.user_id = auth.uid()
  )
);

drop policy if exists "users can view own deal documents" on storage.objects;
create policy "users can view own deal documents"
on storage.objects for select
using (
  bucket_id = 'deal-documents'
  and exists (
    select 1 from public.deals
    where deals.id::text = split_part(name, '/', 1)
      and deals.user_id = auth.uid()
  )
);

drop policy if exists "users can update own deal documents" on storage.objects;
create policy "users can update own deal documents"
on storage.objects for update
using (
  bucket_id = 'deal-documents'
  and exists (
    select 1 from public.deals
    where deals.id::text = split_part(name, '/', 1)
      and deals.user_id = auth.uid()
  )
)
with check (
  bucket_id = 'deal-documents'
  and exists (
    select 1 from public.deals
    where deals.id::text = split_part(name, '/', 1)
      and deals.user_id = auth.uid()
  )
);

drop policy if exists "users can delete own deal documents" on storage.objects;
create policy "users can delete own deal documents"
on storage.objects for delete
using (
  bucket_id = 'deal-documents'
  and exists (
    select 1 from public.deals
    where deals.id::text = split_part(name, '/', 1)
      and deals.user_id = auth.uid()
  )
);
