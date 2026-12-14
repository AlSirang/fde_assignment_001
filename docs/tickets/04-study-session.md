# 04: Study session

**What to build:** From a deck page, a learner starts a study session. They see every card in the deck once, lowest box first (oldest first within a box). For each card they see the front, click "Show answer" to reveal the back, then grade themselves with "Got it" (card moves up one box, max 5) or "Missed it" (card goes back to box 1). Each answer is saved right away. At the end a summary shows how many they got right and wrong.

**Blocked by:** 03 (Deck page: add and list cards)

**Status:** ready-for-agent

- [ ] `nextBox(box, correct)` written test-first: correct answers in boxes 1–4 go up one box; a correct answer in box 5 stays in 5; a wrong answer from any box goes to 1
- [ ] `buildStudyQueue(cards)` written test-first: orders by box ascending, then created_at ascending; handles an empty list; does not modify its input
- [ ] Deck page has a Study button, disabled when the deck has no cards
- [ ] The session order is fixed when the session starts; a missed card does not come back in the same session
- [ ] Only the front shows until "Show answer" is clicked; then "Got it" and "Missed it" appear
- [ ] `answerCard` Server Action saves the new box (computed with `nextBox`) after each grade, so leaving mid-session keeps answers already given
- [ ] A "Card X of N" counter shows progress
- [ ] The summary shows right and wrong counts, with "Study again" and "Back to deck" links
- [ ] After a session, the deck page shows the updated boxes
