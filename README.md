# StudySprint

A tiny flashcard app: create decks, add cards (front = question, back = answer)
and study a deck with Leitner boxes. A correct answer moves a card up one box
(max 5); a wrong answer sends it back to box 1. Lower boxes are shown first.

**No login:** there are no accounts. Everyone who has the app's URL sees and
edits the same decks and cards (one shared workspace).

Stack: Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest.
Deployed on Vercel.

## Requirements

- Node.js 20.9 or newer
- A Supabase project (the free tier is fine)

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Environment variables (server-only; never commit them):

| Variable              | Where to find it                                              |
| --------------------- | ------------------------------------------------------------- |
| `SUPABASE_URL`        | Supabase dashboard → Project Settings → API                   |
| `SUPABASE_SECRET_KEY` | Supabase dashboard → Project Settings → API keys (secret key) |

The secret key is only used in server code. The browser never talks to
Supabase directly.

## Database setup

Run the SQL in `supabase/schema.sql` in the Supabase SQL editor.
(The tables are added in later tickets; this file does not exist yet.)

## Commands

| Command         | What it does              |
| --------------- | ------------------------- |
| `npm run dev`   | Start the dev server      |
| `npm test`      | Run the Vitest unit tests |
| `npm run lint`  | Lint with ESLint          |
| `npm run build` | Production build          |

## Docs

- Product spec: `docs/PRD.md`
- Tickets: `docs/tickets/`
