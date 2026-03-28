-- CodeVerse Initial Schema
-- Migration: 00001_initial_schema

-- Enable required extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ============================================================
-- TABLES
-- ============================================================

-- profiles
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text,
  avatar_url text,
  bio text,
  level integer not null default 1,
  total_xp integer not null default 0,
  current_streak integer not null default 0,
  longest_streak integer not null default 0,
  last_active_date date,
  preferred_language text not null default 'javascript',
  skill_level text not null default 'beginner' check (skill_level in ('beginner', 'intermediate', 'advanced')),
  onboarding_completed boolean not null default false,
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- tracks
create table public.tracks (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text unique not null,
  description text not null default '',
  icon_url text,
  color text,
  difficulty text not null default 'beginner' check (difficulty in ('beginner', 'intermediate', 'advanced')),
  estimated_hours integer not null default 0,
  is_published boolean not null default false,
  is_premium boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- modules
create table public.modules (
  id uuid primary key default uuid_generate_v4(),
  track_id uuid not null references public.tracks(id) on delete cascade,
  title text not null,
  slug text not null,
  description text not null default '',
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (track_id, slug)
);

-- lessons
create table public.lessons (
  id uuid primary key default uuid_generate_v4(),
  module_id uuid not null references public.modules(id) on delete cascade,
  title text not null,
  slug text not null,
  description text not null default '',
  content text not null default '',
  lesson_type text not null default 'theory' check (lesson_type in ('theory', 'practice', 'quiz', 'project')),
  difficulty text not null default 'easy' check (difficulty in ('easy', 'medium', 'hard')),
  xp_reward integer not null default 10,
  estimated_minutes integer not null default 5,
  starter_code text,
  solution_code text,
  test_code text,
  hints text[] not null default '{}',
  sort_order integer not null default 0,
  is_published boolean not null default false,
  is_premium boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (module_id, slug)
);

-- user_progress
create table public.user_progress (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'completed')),
  score integer,
  completed_at timestamptz,
  attempts integer not null default 0,
  last_code text,
  time_spent_seconds integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

-- badges
create table public.badges (
  id uuid primary key default uuid_generate_v4(),
  name text unique not null,
  slug text unique not null,
  description text not null default '',
  icon_url text not null default '',
  category text not null default 'general',
  criteria jsonb not null default '{}'::jsonb,
  xp_reward integer not null default 0,
  is_secret boolean not null default false,
  created_at timestamptz not null default now()
);

-- user_badges
create table public.user_badges (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  badge_id uuid not null references public.badges(id) on delete cascade,
  earned_at timestamptz not null default now(),
  unique (user_id, badge_id)
);

-- daily_challenges
create table public.daily_challenges (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text not null default '',
  difficulty text not null default 'easy' check (difficulty in ('easy', 'medium', 'hard')),
  starter_code text,
  test_code text,
  xp_reward integer not null default 50,
  challenge_date date unique not null,
  language text not null default 'javascript',
  created_at timestamptz not null default now()
);

-- challenge_submissions
create table public.challenge_submissions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id uuid not null references public.daily_challenges(id) on delete cascade,
  code text not null,
  passed boolean not null default false,
  score integer,
  execution_time_ms integer,
  submitted_at timestamptz not null default now()
);

-- projects
create table public.projects (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text not null default '',
  code text not null default '',
  language text not null default 'javascript',
  is_public boolean not null default false,
  likes_count integer not null default 0,
  forked_from uuid references public.projects(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- project_likes
create table public.project_likes (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, project_id)
);

-- ai_conversations
create table public.ai_conversations (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid references public.lessons(id) on delete set null,
  messages jsonb not null default '[]'::jsonb,
  tokens_used integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- certificates
create table public.certificates (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  track_id uuid not null references public.tracks(id) on delete cascade,
  certificate_url text not null,
  issued_at timestamptz not null default now(),
  verification_code text unique not null default encode(gen_random_bytes(16), 'hex'),
  unique (user_id, track_id)
);

-- subscriptions
create table public.subscriptions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid unique not null references public.profiles(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free', 'pro', 'team')),
  status text not null default 'active' check (status in ('active', 'canceled', 'past_due', 'trialing')),
  stripe_customer_id text,
  stripe_subscription_id text,
  current_period_start timestamptz not null default now(),
  current_period_end timestamptz not null default now() + interval '30 days',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- activity_log
create table public.activity_log (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  action text not null,
  entity_type text,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- ============================================================
-- INDEXES
-- ============================================================

create index idx_profiles_username on public.profiles(username);
create index idx_profiles_total_xp on public.profiles(total_xp desc);
create index idx_profiles_level on public.profiles(level desc);

create index idx_tracks_slug on public.tracks(slug);
create index idx_tracks_published on public.tracks(is_published) where is_published = true;

create index idx_modules_track_id on public.modules(track_id);
create index idx_modules_sort_order on public.modules(track_id, sort_order);

create index idx_lessons_module_id on public.lessons(module_id);
create index idx_lessons_sort_order on public.lessons(module_id, sort_order);

create index idx_user_progress_user on public.user_progress(user_id);
create index idx_user_progress_lesson on public.user_progress(lesson_id);
create index idx_user_progress_status on public.user_progress(user_id, status);

create index idx_user_badges_user on public.user_badges(user_id);
create index idx_user_badges_badge on public.user_badges(badge_id);

create index idx_daily_challenges_date on public.daily_challenges(challenge_date);

create index idx_challenge_submissions_user on public.challenge_submissions(user_id);
create index idx_challenge_submissions_challenge on public.challenge_submissions(challenge_id);

create index idx_projects_user on public.projects(user_id);
create index idx_projects_public on public.projects(is_public) where is_public = true;
create index idx_projects_likes on public.projects(likes_count desc) where is_public = true;

create index idx_project_likes_project on public.project_likes(project_id);

create index idx_ai_conversations_user on public.ai_conversations(user_id);

create index idx_certificates_user on public.certificates(user_id);
create index idx_certificates_verification on public.certificates(verification_code);

create index idx_subscriptions_user on public.subscriptions(user_id);
create index idx_subscriptions_stripe on public.subscriptions(stripe_customer_id);

create index idx_activity_log_user on public.activity_log(user_id);
create index idx_activity_log_created on public.activity_log(created_at desc);
create index idx_activity_log_action on public.activity_log(user_id, action);

-- ============================================================
-- UPDATED_AT TRIGGER
-- ============================================================

create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_updated_at before update on public.profiles
  for each row execute function public.handle_updated_at();
create trigger set_updated_at before update on public.tracks
  for each row execute function public.handle_updated_at();
create trigger set_updated_at before update on public.modules
  for each row execute function public.handle_updated_at();
create trigger set_updated_at before update on public.lessons
  for each row execute function public.handle_updated_at();
create trigger set_updated_at before update on public.user_progress
  for each row execute function public.handle_updated_at();
create trigger set_updated_at before update on public.projects
  for each row execute function public.handle_updated_at();
create trigger set_updated_at before update on public.ai_conversations
  for each row execute function public.handle_updated_at();
create trigger set_updated_at before update on public.subscriptions
  for each row execute function public.handle_updated_at();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table public.profiles enable row level security;
alter table public.tracks enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.user_progress enable row level security;
alter table public.badges enable row level security;
alter table public.user_badges enable row level security;
alter table public.daily_challenges enable row level security;
alter table public.challenge_submissions enable row level security;
alter table public.projects enable row level security;
alter table public.project_likes enable row level security;
alter table public.ai_conversations enable row level security;
alter table public.certificates enable row level security;
alter table public.subscriptions enable row level security;
alter table public.activity_log enable row level security;

-- profiles: users can read all, update own
create policy "Profiles are viewable by everyone" on public.profiles
  for select using (true);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = id);

-- tracks: everyone can read published
create policy "Published tracks are viewable by everyone" on public.tracks
  for select using (is_published = true);

-- modules: everyone can read published
create policy "Published modules are viewable by everyone" on public.modules
  for select using (is_published = true);

-- lessons: everyone can read published
create policy "Published lessons are viewable by everyone" on public.lessons
  for select using (is_published = true);

-- user_progress: users can CRUD own
create policy "Users can view own progress" on public.user_progress
  for select using (auth.uid() = user_id);
create policy "Users can insert own progress" on public.user_progress
  for insert with check (auth.uid() = user_id);
create policy "Users can update own progress" on public.user_progress
  for update using (auth.uid() = user_id);

-- badges: everyone can read
create policy "Badges are viewable by everyone" on public.badges
  for select using (true);

-- user_badges: users can view own
create policy "Users can view own badges" on public.user_badges
  for select using (auth.uid() = user_id);
create policy "Users can insert own badges" on public.user_badges
  for insert with check (auth.uid() = user_id);

-- daily_challenges: everyone can read
create policy "Daily challenges are viewable by everyone" on public.daily_challenges
  for select using (true);

-- challenge_submissions: users can CRUD own
create policy "Users can view own submissions" on public.challenge_submissions
  for select using (auth.uid() = user_id);
create policy "Users can insert own submissions" on public.challenge_submissions
  for insert with check (auth.uid() = user_id);

-- projects: owner can CRUD, public projects visible to all
create policy "Public projects are viewable by everyone" on public.projects
  for select using (is_public = true or auth.uid() = user_id);
create policy "Users can insert own projects" on public.projects
  for insert with check (auth.uid() = user_id);
create policy "Users can update own projects" on public.projects
  for update using (auth.uid() = user_id);
create policy "Users can delete own projects" on public.projects
  for delete using (auth.uid() = user_id);

-- project_likes: users can like/unlike
create policy "Users can view likes" on public.project_likes
  for select using (true);
create policy "Users can insert own likes" on public.project_likes
  for insert with check (auth.uid() = user_id);
create policy "Users can delete own likes" on public.project_likes
  for delete using (auth.uid() = user_id);

-- ai_conversations: users can CRUD own
create policy "Users can view own conversations" on public.ai_conversations
  for select using (auth.uid() = user_id);
create policy "Users can insert own conversations" on public.ai_conversations
  for insert with check (auth.uid() = user_id);
create policy "Users can update own conversations" on public.ai_conversations
  for update using (auth.uid() = user_id);

-- certificates: users can view own, anyone with verification code
create policy "Users can view own certificates" on public.certificates
  for select using (auth.uid() = user_id);
create policy "Certificates are verifiable by everyone" on public.certificates
  for select using (true);

-- subscriptions: users can view own
create policy "Users can view own subscription" on public.subscriptions
  for select using (auth.uid() = user_id);

-- activity_log: users can view own
create policy "Users can view own activity" on public.activity_log
  for select using (auth.uid() = user_id);
create policy "Users can insert own activity" on public.activity_log
  for insert with check (auth.uid() = user_id);

-- ============================================================
-- AUTO-CREATE PROFILE ON SIGNUP
-- ============================================================

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', 'user_' || substr(new.id::text, 1, 8)),
    coalesce(new.raw_user_meta_data->>'display_name', new.raw_user_meta_data->>'full_name'),
    new.raw_user_meta_data->>'avatar_url'
  );

  insert into public.subscriptions (user_id, plan, status)
  values (new.id, 'free', 'active');

  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
