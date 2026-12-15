"use client";

import Link from "next/link";
import { useEffect, useReducer, useRef, useState } from "react";
import { answerCard } from "@/app/actions";
import { alert, muted, primaryButton, secondaryButton, textLink } from "@/app/ui";
import type { Card } from "@/lib/db";
import { canGrade } from "@/lib/grade-guard";
import { safeCall } from "@/lib/safe-call";
import { currentCard, startSession, studyReducer } from "@/lib/study-session";
import { FlipCard } from "./flip-card";
import { ProgressBar } from "./progress-bar";
import { StudySummary } from "./study-summary";
import { useStudyKeys } from "./use-study-keys";

export type StudyCard = Pick<Card, "id" | "front" | "back">;

const actions = "mt-6 grid grid-cols-2 gap-3";

// `cards` is copied into the session when it starts. Saving an answer refreshes this
// page's props with the new order, but the running session keeps its own queue.
export function StudySession({ deckId, cards }: { deckId: string; cards: StudyCard[] }) {
  const [state, dispatch] = useReducer(studyReducer<StudyCard>, cards, startSession);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const revealedAt = useRef<number | null>(null);
  const gradeGroupRef = useRef<HTMLDivElement>(null);
  const savingRef = useRef(false); // set at once, so two fast grades can't both save
  const showAnswerRef = useRef<HTMLButtonElement>(null);
  const card = currentCard(state);

  function reveal() {
    if (state.revealed) return;
    revealedAt.current = Date.now();
    dispatch({ type: "reveal" });
  }

  async function grade(correct: boolean) {
    if (!card || savingRef.current || !canGrade(revealedAt.current, Date.now())) return;
    savingRef.current = true;
    setSaving(true);
    setError(null);
    const result = await safeCall(() => answerCard(card.id, correct));
    savingRef.current = false;
    setSaving(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    revealedAt.current = null;
    dispatch({ type: "grade", correct });
  }

  useStudyKeys(card !== null, state.revealed, (action) => {
    if (action === "reveal") reveal();
    else grade(action === "got");
  });

  // Keep keyboard focus near the next thing to press: the clicked button disappears
  // when the card flips or moves on, which would otherwise drop focus to the page.
  // After a flip, focus goes to the grade group, not "Got it": a focused button would
  // treat a second Space/Enter as a click and grade a card the user never chose.
  // Compared with the previous step, so first load (and a dev double-run) leaves focus alone.
  const step = useRef({ revealed: state.revealed, index: state.index });
  useEffect(() => {
    const before = step.current;
    step.current = { revealed: state.revealed, index: state.index };
    if (before.revealed === state.revealed && before.index === state.index) return;
    if (state.revealed) gradeGroupRef.current?.focus();
    else showAnswerRef.current?.focus();
  }, [state.revealed, state.index]);

  if (!card) {
    return <StudySummary deckId={deckId} right={state.right} wrong={state.wrong} onRestart={() => dispatch({ type: "restart", cards })} />;
  }

  return (
    <section className="mt-6" aria-label="Study card">
      <ProgressBar position={state.index + 1} total={state.queue.length} />
      <FlipCard key={card.id} front={card.front} back={card.back} flipped={state.revealed} onFlip={reveal} />
      {/* "Got it" appears where "Show answer" was; canGrade ignores the second click of a double-click. */}
      {state.revealed ? (
        <div
          key="grade"
          ref={gradeGroupRef}
          tabIndex={-1}
          role="group"
          aria-label="Grade this card: 1 for Got it, 2 for Missed it"
          className={`${actions} rounded-lg outline-none`}
        >
          <button type="button" className={primaryButton} disabled={saving} onClick={() => grade(true)}>
            Got it
          </button>
          <button type="button" className={secondaryButton} disabled={saving} onClick={() => grade(false)}>
            Missed it
          </button>
        </div>
      ) : (
        <div key="reveal" className="mt-6">
          <button ref={showAnswerRef} type="button" className={`${primaryButton} w-full`} onClick={reveal}>
            Show answer
          </button>
        </div>
      )}
      <div aria-live="polite" className="mt-3">
        {saving && <p className={muted}>Saving…</p>}
        {!saving && error && (
          <div className={alert}>
            <p>{error}</p>
            <Link href={`/decks/${deckId}`} className={`mt-1 inline-block ${textLink}`}>
              Back to deck
            </Link>
          </div>
        )}
      </div>
      <p className={`mt-6 hidden text-center sm:block ${muted}`}>
        Keyboard: Space to flip, 1 for Got it, 2 for Missed it
      </p>
    </section>
  );
}
