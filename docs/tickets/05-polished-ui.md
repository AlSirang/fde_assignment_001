# 05: Polished UI

**What to build:** Give all three pages (deck list, deck page, study session) one consistent, intentional look using the frontend-design skill, so StudySprint feels like a finished product rather than a default template. Behaviour does not change: this ticket is about look and feel only.

**Blocked by:** 04 (Study session)

**Status:** ready-for-agent

- [ ] The frontend-design skill is used to pick a visual direction (typography, colour, spacing), and the plan is shown to the user before coding
- [ ] All three pages share the same layout, header and styling, built with Tailwind
- [ ] The study card has a clear front/answer reveal and obvious "Got it" / "Missed it" buttons
- [ ] Form errors, empty states and the disabled Study button are clearly styled
- [ ] Pages work on a phone-sized screen as well as desktop
- [ ] Accessible basics: every input has a label, focus states are visible, and text contrast is readable
- [ ] No behaviour changes; `npm test`, `npm run lint` and `npm run build` still pass
- [ ] No new npm packages (fonts, icon or animation libraries) without asking first
- [ ] Files stay under about 200 lines
