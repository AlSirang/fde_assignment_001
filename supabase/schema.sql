-- Decks: a named group of flashcards.
create table if not exists public.decks (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

-- Deck names: 1 to 100 characters, matching validateDeckName (PRD story 4).
-- Dropped and re-added so re-running this file also fixes an older limit.
alter table public.decks drop constraint if exists decks_name_check;
alter table public.decks
  add constraint decks_name_check check (char_length(name) between 1 and 100);

-- RLS on with no policies: only the server's secret key can read or write.
alter table public.decks enable row level security;

-- The secret key connects as service_role. New Supabase projects don't grant
-- table privileges to API roles automatically, so grant only what the app uses.
grant select, insert on public.decks to service_role;

-- Cards: front (question) and back (answer), each in a Leitner box 1–5.
create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks (id) on delete cascade,
  front text not null,
  back text not null,
  box int not null default 1 check (box between 1 and 5),
  created_at timestamptz not null default now()
);

-- Speeds up "cards in this deck, oldest first".
create index if not exists cards_deck_id_created_at_idx
  on public.cards (deck_id, created_at);

alter table public.cards enable row level security;

grant select, insert on public.cards to service_role;

-- Study sessions move cards between boxes; only the box column is writable.
grant update (box) on public.cards to service_role;
