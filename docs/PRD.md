# StudySprint — PRD

Status: ready-for-agent

## Problem Statement

I want to memorise facts (vocabulary, definitions, exam answers) but re-reading notes is slow and I can't tell which facts I actually know. Generic flashcard apps are heavy, need an account, and push features I don't need. I want a tiny tool where I can write my own question/answer cards and drill them, with the cards I keep getting wrong shown to me first.

## Solution

StudySprint is a small web app with no login. I create decks, add cards to a deck (front = question, back = answer), and study a deck. Studying uses Leitner boxes: every card sits in box 1–5. When I answer a card correctly it moves up one box (max 5); when I get it wrong it drops back to box 1. A study session goes through every card in the deck once, lowest box first, so my weakest cards come up first. At the end I see how many I got right and wrong.

## User Stories

### Decks

1. As a learner, I want to see a list of all decks on the home page, so that I can pick what to study.
2. As a learner, I want to create a deck by typing a name, so that I can group related cards.
3. As a learner, I want deck creation to reject an empty name, so that I don't end up with unnamed decks.
4. As a learner, I want deck creation to reject names longer than 100 characters, so that names stay readable.
5. As a learner, I want leading/trailing whitespace in the deck name ignored, so that "  Spanish " and "Spanish" are treated the same and a name of only spaces counts as empty.
6. As a learner, I want to see a clear error message next to the form when my deck name is invalid, so that I know how to fix it.
7. As a learner, I want the new deck to appear in the list right after I create it, so that I know it worked.
8. As a learner, I want to see a friendly message when there are no decks yet, so that I know to create one.
9. As a learner, I want to click a deck to open it, so that I can manage its cards.

### Cards

10. As a learner, I want to see all cards in a deck with their front, back and current box, so that I can review what's in it and how well I know it.
11. As a learner, I want to add a card with a front (question) and back (answer), so that I can build up my deck.
12. As a learner, I want card creation to reject an empty front or back, so that every card is usable.
13. As a learner, I want card creation to reject a front or back longer than 200 characters, so that cards stay short and focused.
14. As a learner, I want whitespace-only fronts/backs treated as empty, so that I can't save blank-looking cards.
15. As a learner, I want to see which field is invalid and why, so that I can fix it quickly.
16. As a learner, I want new cards to start in box 1, so that they're studied before cards I already know.
17. As a learner, I want the new card to appear in the list right after I add it, so that I know it worked.
18. As a learner, I want to delete a card, so that I can remove mistakes or cards I no longer need.
19. As a learner, I want to see a friendly message when a deck has no cards, so that I know to add some.
20. As a learner, I want a way back to the deck list from a deck page, so that I can switch decks.
21. As a learner, I want a sensible "not found" page if I open a deck that doesn't exist, so that I'm not shown a crash.

### Study

22. As a learner, I want a Study button on the deck page, so that I can start a session.
23. As a learner, I want the Study button disabled when the deck has no cards, so that I can't start an empty session.
24. As a learner, I want a session to include every card in the deck exactly once, so that I review the whole deck.
25. As a learner, I want cards in lower boxes shown first, so that I focus on what I know least.
26. As a learner, I want cards within the same box shown oldest first, so that the order is predictable.
27. As a learner, I want the session order fixed when the session starts, so that a card I just missed doesn't jump back in front of me.
28. As a learner, I want to see only the front of a card first, so that I can try to recall the answer.
29. As a learner, I want a "Show answer" button that reveals the back, so that I can check myself.
30. As a learner, I want "Got it" and "Missed it" buttons after the answer is revealed, so that I can grade myself honestly.
31. As a learner, I want "Got it" to move the card up one box, up to a maximum of 5, so that cards I know are shown later.
32. As a learner, I want "Missed it" to send the card back to box 1, so that I review it again soon.
33. As a learner, I want each answer saved immediately, so that my progress isn't lost if I close the tab mid-session.
34. As a learner, I want to see my progress through the session (e.g. "Card 3 of 10"), so that I know how much is left.
35. As a learner, I want a summary at the end showing how many I got right and wrong, so that I get quick feedback on the session.
36. As a learner, I want "Study again" and "Back to deck" links on the summary, so that I can continue easily.

### Operations

37. As the developer, I want the Supabase secret key used only on the server, so that it never leaks to the browser.
38. As the developer, I want all input validated on the server, so that bad data can't be written by bypassing the UI.
39. As the developer, I want the app to deploy to Vercel with only Supabase environment variables, so that there are no paid services or extra keys.

## Implementation Decisions

### Modules

- **Study logic module (`leitner`)** — pure, no I/O. Interface:
  - `nextBox(box, correct)` → `correct ? min(box + 1, 5) : 1`. Boxes are integers 1–5.
  - `buildStudyQueue(cards)` → a new array of the given cards sorted by `box` ascending, then `created_at` ascending. Does not mutate its input.
- **Validation module (`validation`)** — pure, no I/O. Interface:
  - `validateDeckName(name)` → trims; required; max 100 characters.
  - `validateCard({ front, back })` → trims both; each required; each max 200 characters.
  - Both return a result: `{ ok: true, value }` with the trimmed values, or `{ ok: false, errors }` with a message per invalid field.
- **Database access** — a small server-only module that creates the Supabase client with the secret key. It must never be imported from client components.
- **Server Actions** — thin wrappers: `createDeck`, `createCard`, `deleteCard`, `answerCard`. Each validates input with the validation module (or `nextBox` for answers), writes to Supabase, and revalidates the affected page. They return validation errors to the form rather than throwing.
- **Pages** (App Router):
  - Home (`/`): deck list plus "New deck" form.
  - Deck (`/decks/[id]`): card list (front, back, box), "Add card" form, delete button per card, Study button, link back home. Unknown id → not-found.
  - Study (`/decks/[id]/study`): a Server Component loads the deck's cards and orders them with `buildStudyQueue`; a small client component runs the session (front → Show answer → Got it / Missed it → next card → summary) and calls `answerCard` after each grade.

### Schema

- `decks`: `id` (uuid, primary key), `name` (text, not null), `created_at` (timestamptz, default now).
- `cards`: `id` (uuid, primary key), `deck_id` (uuid, not null, references `decks` with on-delete-cascade), `front` (text, not null), `back` (text, not null), `box` (int, not null, default 1, check 1–5), `created_at` (timestamptz, default now).
- No review history or session tables. Progress is only the `box` column.
- The cascade is in place so the stretch-goal deck delete needs no schema change.

### Architecture & security

- All reads happen in Server Components and all writes in Server Actions, using `SUPABASE_SECRET_KEY`. The browser never talks to Supabase directly and there is no anon/publishable key in the app.
- Row Level Security is enabled on both tables with no policies, so only the secret key can access data.
- Secrets come only from `process.env`.
- No login: one shared workspace for everyone who has the URL. This is documented in the README.
- Session state (current position, right/wrong counts) lives only in client memory. Only box changes are saved.

## Testing Decisions

- Good tests check external behaviour through a module's public interface (inputs → outputs), not internal details. They must not reach into private helpers or assert on how a result was computed.
- Tests are written first (red → green), per the project rules. Tests are never deleted or weakened to make them pass.
- **Tested with Vitest unit tests:**
  - `leitner`: `nextBox` for correct answers in boxes 1–4, a correct answer in box 5 (stays 5), and wrong answers from every box (→ 1). `buildStudyQueue` for ordering by box, tie-breaking by `created_at`, an empty list, and not mutating its input.
  - `validation`: valid input (values returned trimmed), empty, whitespace-only, exactly the limit (100 / 200), one over the limit, and errors reported per field for cards.
- **Not unit-tested:** Server Actions, pages and the database module. They have no logic of their own and are checked by hand against the running app. Mocking Supabase is deliberately avoided.
- **Prior art:** none yet. These are the first tests in the repo and set the pattern.

## Out of Scope

- Login, accounts or sharing between users.
- Editing decks or cards, and deleting decks (deck delete is a stretch goal; card delete is in scope).
- Images, rich text, import or export.
- Statistics pages, charts, streaks or reminders (the end-of-session right/wrong summary is not a stats page).
- Time-based Leitner scheduling or due dates. The box only decides the order.
- Typed answers or automatic answer checking.
- Anything that needs a paid service or an API key besides Supabase.

## Further Notes

- This is a 2-hour assignment, so the MVP is deliberately tiny. If there's time left, the first additions are: (1) deck delete (cascades to cards), then (2) card editing.
- Project rules from CLAUDE.md apply: one ticket at a time, plan before coding, ask before adding an npm package, keep files under ~200 lines.
- New npm dependencies needed (to be approved at ticket time): the Supabase JS client, and Vitest if it isn't already set up.
