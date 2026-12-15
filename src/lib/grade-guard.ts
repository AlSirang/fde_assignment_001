// How long after "Show answer" a grade is ignored. A double-click on "Show answer"
// would otherwise land on "Got it" and grade a card the user never saw. Matches the
// card's 400ms flip.
export const GRADE_DELAY_MS = 400;

// revealedAt: when the answer was shown (ms), or null if it is still hidden.
export function canGrade(revealedAt: number | null, now: number): boolean {
  return revealedAt !== null && now - revealedAt >= GRADE_DELAY_MS;
}
