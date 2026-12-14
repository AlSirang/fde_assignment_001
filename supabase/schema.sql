-- Decks: a named group of flashcards.
create table if not exists public.decks (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

-- RLS on with no policies: only the server's secret key can read or write.
alter table public.decks enable row level security;

-- The secret key connects as service_role. New Supabase projects don't grant
-- table privileges to API roles automatically, so grant only what the app uses.
grant select, insert on public.decks to service_role;
