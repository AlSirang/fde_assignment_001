# 03: Deck page: add and list cards

**What to build:** Opening a deck shows its name and all its cards, each with its front, back and current Leitner box. A learner can add a card with a front (question) and back (answer); invalid input is rejected on the server with an error per field. New cards start in box 1. A deck that doesn't exist shows a not-found page.

**Blocked by:** 02 (Create and list decks)

**Status:** ready-for-agent

- [ ] `cards` table (id, deck_id referencing decks with on-delete-cascade, front, back, box int not null default 1 with a 1–5 check, created_at), with RLS enabled and no policies; the SQL is in the repo
- [ ] `validateCard` written test-first: trims both fields; each is required; whitespace-only counts as empty; 200 characters is accepted; 201 is rejected; errors are reported per field; valid input returns trimmed values
- [ ] `createCard` Server Action validates with `validateCard` and returns errors to the form instead of throwing
- [ ] Deck page shows the deck name, its cards (front, back, box) oldest first, and a friendly message when there are no cards
- [ ] The new card appears in box 1 right after it is added
- [ ] Deck page has a link back to the deck list
- [ ] An unknown deck id shows a not-found page, not a crash
