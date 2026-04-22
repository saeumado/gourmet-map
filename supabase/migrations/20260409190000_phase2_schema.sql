create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table if not exists public.countries (
  code text primary key check (char_length(code) = 2 and upper(code) = code),
  name text not null unique,
  currency_code text not null check (char_length(currency_code) = 3 and upper(currency_code) = currency_code),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique,
  display_name text not null,
  avatar_url text,
  default_country_code text not null references public.countries (code),
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.cities (
  id uuid primary key default gen_random_uuid(),
  country_code text not null references public.countries (code) on delete restrict,
  name text not null,
  region_name text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (country_code, name)
);

create table if not exists public.creators (
  id uuid primary key default gen_random_uuid(),
  instagram_handle text not null unique,
  display_name text not null,
  platform text not null default 'instagram' check (platform in ('instagram')),
  country_code text references public.countries (code) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.places (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category text not null check (category in ('restaurant', 'bar', 'cafe')),
  country_code text not null references public.countries (code) on delete restrict,
  city_id uuid references public.cities (id) on delete set null,
  address_text text,
  instagram_handle text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.source_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  creator_id uuid references public.creators (id) on delete set null,
  source_url text not null unique,
  platform text not null default 'instagram' check (platform in ('instagram')),
  caption_text text,
  posted_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.conversions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  source_post_id uuid not null references public.source_posts (id) on delete cascade,
  country_code text not null references public.countries (code) on delete restrict,
  status text not null default 'pending' check (status in ('pending', 'processing', 'needs_review', 'confirmed', 'rejected', 'failed')),
  confidence_score numeric(3,2) not null default 0 check (confidence_score >= 0 and confidence_score <= 1),
  review_notes text,
  confirmed_at timestamptz,
  rejected_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, source_post_id)
);

create table if not exists public.place_mentions (
  id uuid primary key default gen_random_uuid(),
  conversion_id uuid not null references public.conversions (id) on delete cascade,
  place_id uuid not null references public.places (id) on delete cascade,
  creator_id uuid references public.creators (id) on delete set null,
  mention_order integer not null check (mention_order > 0),
  mentioned_name text not null,
  city_id uuid references public.cities (id) on delete set null,
  country_code text not null references public.countries (code) on delete restrict,
  confidence_score numeric(3,2) not null default 0 check (confidence_score >= 0 and confidence_score <= 1),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (conversion_id, mention_order)
);

create table if not exists public.weekly_place_rankings (
  id uuid primary key default gen_random_uuid(),
  country_code text not null references public.countries (code) on delete cascade,
  iso_year integer not null check (iso_year >= 2000),
  iso_week integer not null check (iso_week between 1 and 53),
  place_id uuid not null references public.places (id) on delete cascade,
  rank_position integer not null check (rank_position > 0),
  confirmed_conversion_count integer not null default 0 check (confirmed_conversion_count >= 0),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (country_code, iso_year, iso_week, place_id),
  unique (country_code, iso_year, iso_week, rank_position)
);

create table if not exists public.weekly_creator_rankings (
  id uuid primary key default gen_random_uuid(),
  country_code text not null references public.countries (code) on delete cascade,
  iso_year integer not null check (iso_year >= 2000),
  iso_week integer not null check (iso_week between 1 and 53),
  creator_id uuid not null references public.creators (id) on delete cascade,
  rank_position integer not null check (rank_position > 0),
  confirmed_conversion_count integer not null default 0 check (confirmed_conversion_count >= 0),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (country_code, iso_year, iso_week, creator_id),
  unique (country_code, iso_year, iso_week, rank_position)
);

create index if not exists idx_profiles_default_country on public.profiles (default_country_code);
create index if not exists idx_cities_country_code on public.cities (country_code);
create index if not exists idx_creators_country_code on public.creators (country_code);
create index if not exists idx_places_country_code on public.places (country_code);
create index if not exists idx_places_city_id on public.places (city_id);
create index if not exists idx_source_posts_user_id on public.source_posts (user_id);
create index if not exists idx_source_posts_creator_id on public.source_posts (creator_id);
create index if not exists idx_conversions_user_id on public.conversions (user_id);
create index if not exists idx_conversions_status on public.conversions (status);
create index if not exists idx_place_mentions_conversion_id on public.place_mentions (conversion_id);
create index if not exists idx_weekly_place_rankings_scope on public.weekly_place_rankings (country_code, iso_year, iso_week);
create index if not exists idx_weekly_creator_rankings_scope on public.weekly_creator_rankings (country_code, iso_year, iso_week);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

create or replace function public.enable_updated_at(_schema text, _table text)
returns void
language plpgsql
as $$
begin
  execute format('drop trigger if exists set_updated_at on %I.%I', _schema, _table);
  execute format(
    'create trigger set_updated_at before update on %I.%I for each row execute function public.set_updated_at()',
    _schema,
    _table
  );
end;
$$;

select public.enable_updated_at('public', 'countries');
select public.enable_updated_at('public', 'profiles');
select public.enable_updated_at('public', 'cities');
select public.enable_updated_at('public', 'creators');
select public.enable_updated_at('public', 'places');
select public.enable_updated_at('public', 'source_posts');
select public.enable_updated_at('public', 'conversions');
select public.enable_updated_at('public', 'place_mentions');
select public.enable_updated_at('public', 'weekly_place_rankings');
select public.enable_updated_at('public', 'weekly_creator_rankings');

alter table public.countries enable row level security;
alter table public.profiles enable row level security;
alter table public.cities enable row level security;
alter table public.creators enable row level security;
alter table public.places enable row level security;
alter table public.source_posts enable row level security;
alter table public.conversions enable row level security;
alter table public.place_mentions enable row level security;
alter table public.weekly_place_rankings enable row level security;
alter table public.weekly_creator_rankings enable row level security;

create policy "countries read authenticated" on public.countries for select to authenticated using (true);
create policy "countries admin manage" on public.countries for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "profiles own read" on public.profiles for select to authenticated using (auth.uid() = id or public.is_admin());
create policy "profiles own insert" on public.profiles for insert to authenticated with check (auth.uid() = id or public.is_admin());
create policy "profiles own update" on public.profiles for update to authenticated using (auth.uid() = id or public.is_admin()) with check (auth.uid() = id or public.is_admin());
create policy "profiles admin delete" on public.profiles for delete to authenticated using (public.is_admin());

create policy "cities read authenticated" on public.cities for select to authenticated using (true);
create policy "cities admin manage" on public.cities for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "creators read authenticated" on public.creators for select to authenticated using (true);
create policy "creators admin manage" on public.creators for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "places read authenticated" on public.places for select to authenticated using (true);
create policy "places admin manage" on public.places for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "source_posts own read" on public.source_posts for select to authenticated using (auth.uid() = user_id or public.is_admin());
create policy "source_posts own insert" on public.source_posts for insert to authenticated with check (auth.uid() = user_id or public.is_admin());
create policy "source_posts own update" on public.source_posts for update to authenticated using (auth.uid() = user_id or public.is_admin()) with check (auth.uid() = user_id or public.is_admin());
create policy "source_posts own delete" on public.source_posts for delete to authenticated using (auth.uid() = user_id or public.is_admin());

create policy "conversions own read" on public.conversions for select to authenticated using (auth.uid() = user_id or public.is_admin());
create policy "conversions own insert" on public.conversions for insert to authenticated with check (auth.uid() = user_id or public.is_admin());
create policy "conversions own update" on public.conversions for update to authenticated using (auth.uid() = user_id or public.is_admin()) with check (auth.uid() = user_id or public.is_admin());
create policy "conversions own delete" on public.conversions for delete to authenticated using (auth.uid() = user_id or public.is_admin());

create policy "place_mentions read authenticated" on public.place_mentions for select to authenticated using (true);
create policy "place_mentions admin manage" on public.place_mentions for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "weekly_place_rankings read authenticated" on public.weekly_place_rankings for select to authenticated using (true);
create policy "weekly_place_rankings admin manage" on public.weekly_place_rankings for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "weekly_creator_rankings read authenticated" on public.weekly_creator_rankings for select to authenticated using (true);
create policy "weekly_creator_rankings admin manage" on public.weekly_creator_rankings for all to authenticated using (public.is_admin()) with check (public.is_admin());
