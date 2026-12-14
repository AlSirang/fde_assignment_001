# 01: Project scaffold

**What to build:** An empty StudySprint app that runs locally. A Next.js (App Router, TypeScript) project with Tailwind and Vitest, with all project commands passing, Supabase settings read from environment variables, and a README that explains setup and the no-login model. This is the foundation every later ticket builds on.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Next.js App Router + TypeScript + Tailwind project in the repo root
- [ ] Vitest set up with one passing smoke test
- [ ] `npm run dev`, `npm test`, `npm run lint` and `npm run build` all succeed
- [ ] New npm packages (Vitest, `@supabase/supabase-js`) approved by the user before installing
- [ ] `.env.example` lists the variable names (Supabase URL, `SUPABASE_SECRET_KEY`) with no real values; `.env*` files other than the example stay gitignored
- [ ] README covers local setup, env vars, how to create the database tables, and states that there is no login: everyone with the URL shares one workspace
- [ ] A blank "StudySprint" home page renders at `npm run dev`
