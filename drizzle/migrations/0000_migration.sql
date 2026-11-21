
create extension if not exists btree_gist;

-- ROLES
create type public.app_role as enum ('admin','editor','user');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create or replace function public.is_staff(_user_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role in ('admin','editor'))
$$;

create policy "own profile read" on public.profiles for select to authenticated using (auth.uid() = id or public.is_staff(auth.uid()));
create policy "own profile insert" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "own profile update" on public.profiles for update to authenticated using (auth.uid() = id);

create policy "own roles read" on public.user_roles for select to authenticated using (auth.uid() = user_id or public.has_role(auth.uid(),'admin'));
grant insert, delete on public.user_roles to authenticated;
create policy "admin manage roles insert" on public.user_roles for insert to authenticated with check (public.has_role(auth.uid(),'admin'));
create policy "admin manage roles delete" on public.user_roles for delete to authenticated using (public.has_role(auth.uid(),'admin') and user_id <> auth.uid());

-- new user: profile + first user becomes admin
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1)));
  insert into public.user_roles (user_id, role) values (new.id, 'user');
  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin');
  end if;
  return new;
end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create or replace function public.touch_updated_at() returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end; $$;

-- CATEGORIES & CHANNELS
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
grant select on public.categories to anon, authenticated;
grant insert, update, delete on public.categories to authenticated;
grant all on public.categories to service_role;
alter table public.categories enable row level security;
create policy "categories public read" on public.categories for select to anon, authenticated using (true);
create policy "categories staff write" on public.categories for all to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));

create table public.channels (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  logo_url text,
  category_id uuid references public.categories(id) on delete set null,
  source_type text not null default 'hls' check (source_type in ('hls','iframe')),
  source_url text not null,
  secondary_source_type text check (secondary_source_type in ('hls','iframe')),
  secondary_source_url text,
  is_active boolean not null default true,
  is_featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (source_url ~* '^https://'),
  check (secondary_source_url is null or secondary_source_url ~* '^https://')
);
grant select on public.channels to anon, authenticated;
grant insert, update, delete on public.channels to authenticated;
grant all on public.channels to service_role;
alter table public.channels enable row level security;
create policy "channels public read" on public.channels for select to anon, authenticated using (is_active or public.is_staff(auth.uid()));
create policy "channels staff write" on public.channels for all to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));
create trigger channels_touch before update on public.channels for each row execute function public.touch_updated_at();

-- PROGRAMS (EPG) with conflict lock
create table public.programs (
  id uuid primary key default gen_random_uuid(),
  channel_id uuid not null references public.channels(id) on delete cascade,
  title text not null,
  description text,
  genre text,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  created_at timestamptz not null default now(),
  check (ends_at > starts_at),
  constraint programs_no_overlap exclude using gist (channel_id with =, tstzrange(starts_at, ends_at, '[)') with &&)
);
create index on public.programs (channel_id, starts_at);
grant select on public.programs to anon, authenticated;
grant insert, update, delete on public.programs to authenticated;
grant all on public.programs to service_role;
alter table public.programs enable row level security;
create policy "programs public read" on public.programs for select to anon, authenticated using (true);
create policy "programs staff write" on public.programs for all to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));

-- CONTENTS
create table public.contents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  kind text not null default 'filme' check (kind in ('filme','serie','programa','documentario','outro')),
  description text,
  poster_url text,
  release_year int,
  category_id uuid references public.categories(id) on delete set null,
  channel_id uuid references public.channels(id) on delete set null,
  source_type text check (source_type in ('hls','iframe')),
  source_url text check (source_url is null or source_url ~* '^https://'),
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.contents to anon, authenticated;
grant insert, update, delete on public.contents to authenticated;
grant all on public.contents to service_role;
alter table public.contents enable row level security;
create policy "contents public read" on public.contents for select to anon, authenticated using (is_published or public.is_staff(auth.uid()));
create policy "contents staff write" on public.contents for all to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));
create trigger contents_touch before update on public.contents for each row execute function public.touch_updated_at();

-- WATCH HISTORY
create table public.watch_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  channel_id uuid references public.channels(id) on delete cascade,
  content_id uuid references public.contents(id) on delete cascade,
  watched_at timestamptz not null default now()
);
create index on public.watch_history (user_id, watched_at desc);
grant select, insert, delete on public.watch_history to authenticated;
grant all on public.watch_history to service_role;
alter table public.watch_history enable row level security;
create policy "own history" on public.watch_history for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- CHAT
create table public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  channel_id uuid references public.channels(id) on delete cascade,
  user_id uuid not null,
  display_name text not null,
  body text not null check (char_length(body) between 1 and 500),
  created_at timestamptz not null default now()
);
create index on public.chat_messages (channel_id, created_at desc);
grant select on public.chat_messages to anon, authenticated;
grant insert, delete on public.chat_messages to authenticated;
grant all on public.chat_messages to service_role;
alter table public.chat_messages enable row level security;
create policy "chat public read" on public.chat_messages for select to anon, authenticated using (true);
create policy "chat insert own" on public.chat_messages for insert to authenticated with check (auth.uid() = user_id);
create policy "chat delete own or staff" on public.chat_messages for delete to authenticated using (auth.uid() = user_id or public.is_staff(auth.uid()));
alter publication supabase_realtime add table public.chat_messages;

-- NEWS
create table public.news_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now()
);
grant select on public.news_categories to anon, authenticated;
grant insert, update, delete on public.news_categories to authenticated;
grant all on public.news_categories to service_role;
alter table public.news_categories enable row level security;
create policy "news cat read" on public.news_categories for select to anon, authenticated using (true);
create policy "news cat staff" on public.news_categories for all to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));

create table public.news_sources (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  kind text not null default 'rss' check (kind in ('rss','json_api')),
  url text not null check (url ~* '^https?://'),
  api_key_secret text,
  default_category_id uuid references public.news_categories(id) on delete set null,
  is_active boolean not null default true,
  last_fetched_at timestamptz,
  last_error text,
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.news_sources to authenticated;
grant all on public.news_sources to service_role;
alter table public.news_sources enable row level security;
create policy "news sources staff" on public.news_sources for all to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));

create table public.news_articles (
  id uuid primary key default gen_random_uuid(),
  source_id uuid references public.news_sources(id) on delete set null,
  source_name text,
  original_url text not null unique,
  original_title text not null,
  fingerprint text not null unique,
  slug text not null unique,
  title text not null,
  summary text,
  image_url text,
  category_id uuid references public.news_categories(id) on delete set null,
  status text not null default 'draft' check (status in ('draft','published','rejected')),
  ai_processed boolean not null default false,
  source_published_at timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default now()
);
create index on public.news_articles (status, published_at desc);
grant select on public.news_articles to anon, authenticated;
grant insert, update, delete on public.news_articles to authenticated;
grant all on public.news_articles to service_role;
alter table public.news_articles enable row level security;
create policy "news public read" on public.news_articles for select to anon, authenticated using (status = 'published' or public.is_staff(auth.uid()));
create policy "news staff write" on public.news_articles for all to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));

-- PUSH
create table public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  user_id uuid,
  user_agent text,
  created_at timestamptz not null default now(),
  last_success_at timestamptz
);
grant all on public.push_subscriptions to service_role;
grant select on public.push_subscriptions to authenticated;
alter table public.push_subscriptions enable row level security;
create policy "push subs staff count" on public.push_subscriptions for select to authenticated using (public.is_staff(auth.uid()));

create table public.push_templates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text not null,
  body text not null,
  url text,
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.push_templates to authenticated;
grant all on public.push_templates to service_role;
alter table public.push_templates enable row level security;
create policy "push templates staff" on public.push_templates for all to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));

create table public.push_campaigns (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  url text,
  article_id uuid references public.news_articles(id) on delete set null,
  trigger text not null default 'manual' check (trigger in ('manual','auto')),
  status text not null default 'sending' check (status in ('sending','sent','failed')),
  sent_count int not null default 0,
  failed_count int not null default 0,
  created_by uuid,
  created_at timestamptz not null default now()
);
grant select on public.push_campaigns to authenticated;
grant all on public.push_campaigns to service_role;
alter table public.push_campaigns enable row level security;
create policy "push campaigns staff read" on public.push_campaigns for select to authenticated using (public.is_staff(auth.uid()));

-- SUPPORT
create table public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 255),
  subject text not null check (char_length(subject) between 1 and 200),
  message text not null check (char_length(message) between 1 and 5000),
  status text not null default 'aberto' check (status in ('aberto','em_andamento','resolvido')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant insert on public.support_tickets to anon;
grant select, insert, update, delete on public.support_tickets to authenticated;
grant all on public.support_tickets to service_role;
alter table public.support_tickets enable row level security;
create policy "tickets anyone insert" on public.support_tickets for insert to anon, authenticated with check (user_id is null or user_id = auth.uid());
create policy "tickets own or staff read" on public.support_tickets for select to authenticated using (user_id = auth.uid() or public.is_staff(auth.uid()));
create policy "tickets staff update" on public.support_tickets for update to authenticated using (public.is_staff(auth.uid()));
create policy "tickets staff delete" on public.support_tickets for delete to authenticated using (public.is_staff(auth.uid()));
create trigger tickets_touch before update on public.support_tickets for each row execute function public.touch_updated_at();

-- SETTINGS (single row)
create table public.site_settings (
  id int primary key default 1 check (id = 1),
  site_name text not null default 'NostalTV Channel Site',
  tagline text not null default 'TV Online ao Vivo',
  announcement text,
  featured_channel_id uuid references public.channels(id) on delete set null,
  news_fetch_enabled boolean not null default true,
  ai_enabled boolean not null default true,
  ai_instructions text not null default 'Escreva em português do Brasil, de forma neutra e objetiva.',
  auto_publish_news boolean not null default false,
  auto_push_on_publish boolean not null default false,
  chat_enabled boolean not null default true,
  updated_at timestamptz not null default now()
);
insert into public.site_settings (id) values (1);
grant select on public.site_settings to anon, authenticated;
grant update on public.site_settings to authenticated;
grant all on public.site_settings to service_role;
alter table public.site_settings enable row level security;
create policy "settings public read" on public.site_settings for select to anon, authenticated using (true);
create policy "settings admin update" on public.site_settings for update to authenticated using (public.has_role(auth.uid(),'admin'));

-- Base categories (structure, not fake content)
insert into public.categories (name, slug, sort_order) values
 ('Canais Abertos','canais-abertos',1),('Notícias','noticias',2),('Esportes','esportes',3),('Infantil','infantil',4),
 ('Documentários','documentarios',5),('Filmes e Séries','filmes-e-series',6),('Variedades','variedades',7),('Outros','outros',8);
insert into public.news_categories (name, slug) values
 ('Brasil','brasil'),('Mundo','mundo'),('Política','politica'),('Economia','economia'),('Esportes','esportes'),
 ('Tecnologia','tecnologia'),('Entretenimento','entretenimento'),('Saúde','saude'),('Ciência','ciencia'),('Geral','geral');
insert into public.push_templates (name, title, body, url) values
 ('Nova notícia','NostalTV Notícias','{titulo}','/noticias'),
 ('Ao vivo agora','Começou agora no NostalTV','{titulo} está ao vivo. Toque para assistir.','/'),
 ('Alerta importante','⚠️ Alerta','{mensagem}','/noticias');
