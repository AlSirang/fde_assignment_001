# 02: Create and list decks

**What to build:** On the home page, a learner sees all decks and can create a new deck by name. Invalid names are rejected on the server with a clear message next to the form. Each deck in the list links to its deck page.

**Blocked by:** 01 (Project scaffold)

**Status:** ready-for-agent

- [ ] `decks` table (id, name, created_at) exists, with Row Level Security enabled and no policies; the SQL is in the repo
- [ ] A server-only Supabase client uses `SUPABASE_SECRET_KEY` from `process.env` and is never imported by client components
- [ ] `validateDeckName` written test-first: trims input; empty or whitespace-only is rejected; 100 characters is accepted; 101 is rejected; valid input returns the trimmed name
- [ ] `createDeck` Server Action validates with `validateDeckName` and returns errors to the form instead of throwing
- [ ] Home page lists decks (oldest first) and shows a friendly message when there are none
- [ ] The new deck appears in the list right after it is created
- [ ] Each deck links to its deck page (the page itself comes in ticket 03)
