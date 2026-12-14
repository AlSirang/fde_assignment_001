# 06: Deploy

**What to build:** StudySprint runs on a public Vercel URL, connected to the Supabase database, so anyone with the link can use it. Can be done any time after ticket 01; once set up, later tickets are deployed by redeploying.

**Blocked by:** 01 (Project scaffold)

**Status:** ready-for-agent

- [ ] The app is deployed to Vercel and the production URL loads
- [ ] Supabase URL and `SUPABASE_SECRET_KEY` are set as Vercel environment variables, not committed; the secret key is not exposed to the browser (no `NEXT_PUBLIC_` prefix)
- [ ] The database tables from the finished tickets exist in the Supabase project used in production
- [ ] Whatever has been built so far works on the deployed URL (e.g. after 02: creating and listing decks)
- [ ] The README includes the live URL and how to redeploy
- [ ] Any new tool or package needed for deploying (e.g. the Vercel CLI) is approved by the user first
