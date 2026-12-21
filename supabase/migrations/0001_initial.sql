-- TAPMARK Multi-Tenant Product Identity & Verification Schema (Phase 1-2 MVP)
-- Apply via Supabase MCP or SQL Editor.

create extension if not exists pgcrypto with schema extensions;

-- 1. Organizations (Brand Workspaces)
create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  slug text unique,
  created_at timestamptz not null default now()
);

-- 2. Organization Members (RBAC)
create table if not exists public.organization_members (
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'owner' check (role in ('owner', 'manager', 'staff')),
  created_at timestamptz not null default now(),
  primary key (organization_id, user_id)
);

-- 3. Brand Profiles
create table if not exists public.brand_profiles (
  organization_id uuid primary key references public.organizations(id) on delete cascade,
  display_name text not null,
  logo_url text,
  description text,
  brand_story text,
  website_url text,
  instagram_url text,
  support_email text,
  accent_color text default '#C5A46D',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Collections
create table if not exists public.collections (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  season text,
  description text,
  created_at timestamptz not null default now(),
  unique (organization_id, name),
  unique (id, organization_id)
);

-- 5. Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  collection_id uuid,
  name text not null check (char_length(name) between 1 and 120),
  product_ref text not null check (char_length(product_ref) between 2 and 40),
  category text not null default 'Apparel',
  description text,
  material_info text,
  care_instructions text,
  image_url text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, product_ref),
  unique (id, organization_id),
  foreign key (collection_id, organization_id) references public.collections(id, organization_id) on delete set null
);

-- 6. NFC Tags (only SHA-256 token hash is persisted; never raw secret URL token)
create table if not exists public.nfc_tags (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  token_hash text not null unique,
  tag_label text,
  chip_type text not null default 'NTAG215',
  tag_uid text,
  status text not null default 'assigned' check (status in ('assigned', 'revoked', 'flagged')),
  revoked_reason text,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id) on delete set null,
  unique (id, organization_id)
);

-- 7. Tag Assignments (Audit history of tag -> product links)
create table if not exists public.tag_assignments (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  tag_id uuid not null references public.nfc_tags(id) on delete restrict,
  product_id uuid not null,
  assigned_at timestamptz not null default now(),
  unassigned_at timestamptz,
  foreign key (product_id, organization_id) references public.products(id, organization_id) on delete cascade,
  foreign key (tag_id, organization_id) references public.nfc_tags(id, organization_id) on delete restrict
);

create unique index if not exists one_active_assignment_per_tag
  on public.tag_assignments(tag_id) where unassigned_at is null;

-- 8. Verification Events (Privacy-conscious scan analytics)
create table if not exists public.verification_events (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  tag_id uuid not null references public.nfc_tags(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  result text not null check (result in ('registered', 'revoked', 'suspicious')),
  device_category text not null default 'other' check (device_category in ('ios', 'android', 'desktop', 'other')),
  coarse_region text,
  created_at timestamptz not null default now()
);

-- 9. Customer Issue Reports
create table if not exists public.issue_reports (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  tag_id uuid not null references public.nfc_tags(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  issue_type text not null check (issue_type in ('suspected_counterfeit', 'damaged_tag', 'wrong_product', 'other')),
  message text not null check (char_length(message) between 5 and 1000),
  reporter_email text,
  status text not null default 'open' check (status in ('open', 'reviewed', 'resolved')),
  created_at timestamptz not null default now()
);

-- 10. Audit Logs
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Helper Security Functions
create or replace function public.is_org_member(target_org uuid)
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.organization_members m
    where m.organization_id = target_org and m.user_id = auth.uid()
  )
$$;

create or replace function public.is_org_owner(target_org uuid)
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.organization_members m
    where m.organization_id = target_org and m.user_id = auth.uid() and m.role = 'owner'
  )
$$;

-- Auto-create starter workspace on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
declare
  new_org uuid;
  display text;
begin
  display := coalesce(
    nullif(trim(new.raw_user_meta_data->>'brand_name'), ''),
    coalesce(nullif(split_part(new.email, '@', 1), ''), 'My Brand') || ' Studio'
  );
  insert into public.organizations(name) values (left(display, 120)) returning id into new_org;
  insert into public.organization_members(organization_id, user_id, role) values (new_org, new.id, 'owner');
  insert into public.brand_profiles(organization_id, display_name) values (new_org, left(display, 120));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Public product verification lookup (scoped security definer)
create or replace function public.lookup_public_product(
  p_token text,
  p_device_category text default 'other',
  p_coarse_region text default null
)
returns table(
  product_name text,
  product_ref text,
  product_description text,
  material_info text,
  care_instructions text,
  product_image_url text,
  product_category text,
  registered_at timestamptz,
  brand_name text,
  brand_logo_url text,
  brand_story text,
  brand_website_url text,
  brand_instagram_url text,
  brand_support_email text,
  collection_name text,
  chip_type text,
  status text,
  scan_count bigint
)
language plpgsql security definer set search_path = public, extensions
as $$
declare
  token_digest text;
  safe_device text;
  safe_region text;
  found_tag record;
  computed_status text;
  total_scans bigint;
begin
  if p_token is null or length(p_token) < 30 or length(p_token) > 120 then
    return;
  end if;

  safe_device := case when p_device_category in ('ios', 'android', 'desktop', 'other') then p_device_category else 'other' end;
  safe_region := left(nullif(trim(coalesce(p_coarse_region, '')), ''), 64);
  token_digest := encode(digest(p_token, 'sha256'), 'hex');

  select
    t.id as tag_id,
    t.organization_id,
    t.status as tag_status,
    t.chip_type,
    t.created_at as tag_created_at,
    p.id as product_id,
    p.name as product_name,
    p.product_ref,
    p.description as product_description,
    p.material_info,
    p.care_instructions,
    p.image_url as product_image_url,
    p.category as product_category,
    coalesce(bp.display_name, o.name) as brand_name,
    bp.logo_url as brand_logo_url,
    bp.brand_story,
    bp.website_url as brand_website_url,
    bp.instagram_url as brand_instagram_url,
    bp.support_email as brand_support_email,
    c.name as collection_name
  into found_tag
  from public.nfc_tags t
  join public.tag_assignments a on a.tag_id = t.id and a.unassigned_at is null
  join public.products p on p.id = a.product_id and p.organization_id = a.organization_id
  join public.organizations o on o.id = t.organization_id
  left join public.brand_profiles bp on bp.organization_id = o.id
  left join public.collections c on c.id = p.collection_id
  where t.token_hash = token_digest and p.status = 'published'
  limit 1;

  if not found then
    return;
  end if;

  computed_status := case
    when found_tag.tag_status = 'revoked' then 'revoked'
    when found_tag.tag_status = 'flagged' then 'suspicious'
    else 'registered'
  end;

  insert into public.verification_events(organization_id, tag_id, product_id, result, device_category, coarse_region)
  values (found_tag.organization_id, found_tag.tag_id, found_tag.product_id, computed_status, safe_device, safe_region);

  select count(*) into total_scans
  from public.verification_events ve
  where ve.tag_id = found_tag.tag_id;

  return query select
    found_tag.product_name,
    found_tag.product_ref,
    found_tag.product_description,
    found_tag.material_info,
    found_tag.care_instructions,
    found_tag.product_image_url,
    found_tag.product_category,
    found_tag.tag_created_at,
    found_tag.brand_name,
    found_tag.brand_logo_url,
    found_tag.brand_story,
    found_tag.brand_website_url,
    found_tag.brand_instagram_url,
    found_tag.brand_support_email,
    found_tag.collection_name,
    found_tag.chip_type,
    computed_status,
    total_scans;
end;
$$;

revoke all on function public.lookup_public_product(text, text, text) from public;
grant execute on function public.lookup_public_product(text, text, text) to anon, authenticated;

-- Public customer issue reporting (scoped security definer)
create or replace function public.report_tag_issue(
  p_token text,
  p_issue_type text,
  p_message text,
  p_reporter_email text default null
)
returns boolean
language plpgsql security definer set search_path = public, extensions
as $$
declare
  token_digest text;
  found_tag record;
begin
  if p_token is null or length(p_token) < 30 or length(p_token) > 120 then
    return false;
  end if;
  if p_issue_type not in ('suspected_counterfeit', 'damaged_tag', 'wrong_product', 'other') then
    return false;
  end if;
  if p_message is null or char_length(trim(p_message)) < 5 or char_length(trim(p_message)) > 1000 then
    return false;
  end if;

  token_digest := encode(digest(p_token, 'sha256'), 'hex');

  select t.id as tag_id, t.organization_id, a.product_id
  into found_tag
  from public.nfc_tags t
  join public.tag_assignments a on a.tag_id = t.id and a.unassigned_at is null
  where t.token_hash = token_digest
  limit 1;

  if not found then
    return false;
  end if;

  insert into public.issue_reports(organization_id, tag_id, product_id, issue_type, message, reporter_email)
  values (found_tag.organization_id, found_tag.tag_id, found_tag.product_id, p_issue_type, trim(p_message), nullif(trim(coalesce(p_reporter_email, '')), ''));

  return true;
end;
$$;

revoke all on function public.report_tag_issue(text, text, text, text) from public;
grant execute on function public.report_tag_issue(text, text, text, text) to anon, authenticated;

-- Enable Row Level Security on all tenant tables
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;
alter table public.brand_profiles enable row level security;
alter table public.collections enable row level security;
alter table public.products enable row level security;
alter table public.nfc_tags enable row level security;
alter table public.tag_assignments enable row level security;
alter table public.verification_events enable row level security;
alter table public.issue_reports enable row level security;
alter table public.audit_logs enable row level security;

-- RLS Policies (strict tenant isolation)
create policy "members read own organizations" on public.organizations
  for select to authenticated using (public.is_org_member(id));
create policy "owners update own organizations" on public.organizations
  for update to authenticated using (public.is_org_owner(id)) with check (public.is_org_owner(id));

create policy "members read own memberships" on public.organization_members
  for select to authenticated using (public.is_org_member(organization_id));
create policy "owners manage memberships" on public.organization_members
  for all to authenticated using (public.is_org_owner(organization_id)) with check (public.is_org_owner(organization_id));

create policy "members manage brand profile" on public.brand_profiles
  for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));

create policy "members manage collections" on public.collections
  for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));

create policy "members manage products" on public.products
  for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));

create policy "members manage tags" on public.nfc_tags
  for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));

create policy "members read assignments" on public.tag_assignments
  for select to authenticated using (public.is_org_member(organization_id));
create policy "members insert assignments" on public.tag_assignments
  for insert to authenticated with check (public.is_org_member(organization_id));
create policy "members update assignments" on public.tag_assignments
  for update to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));

create policy "members read verification events" on public.verification_events
  for select to authenticated using (public.is_org_member(organization_id));

create policy "members manage issue reports" on public.issue_reports
  for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));

create policy "members read audit logs" on public.audit_logs
  for select to authenticated using (public.is_org_member(organization_id));
create policy "members insert audit logs" on public.audit_logs
  for insert to authenticated with check (public.is_org_member(organization_id));

-- Indexes for fast dashboard queries
create index if not exists products_org_created_idx on public.products(organization_id, created_at desc);
create index if not exists tags_org_status_idx on public.nfc_tags(organization_id, status);
create index if not exists verification_org_created_idx on public.verification_events(organization_id, created_at desc);
create index if not exists verification_tag_idx on public.verification_events(tag_id);
create index if not exists issue_reports_org_created_idx on public.issue_reports(organization_id, created_at desc);
create index if not exists audit_logs_org_created_idx on public.audit_logs(organization_id, created_at desc);
