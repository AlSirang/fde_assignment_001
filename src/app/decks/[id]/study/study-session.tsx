"use client";

import Link from "next/link";
import { useReducer, useRef, useState } from "react";
import { answerCard } from "@/app/actions";
import { alert, muted, primaryButton, secondaryButton } from "@/app/ui";
import type { Card } from "@/lib/db";
import { canGrade } from "@/lib/grade-guard";
import { currentCard, startSession, studyReducer } from "@/lib/study-session";
import { FlipCard } from "./flip-card";
import { ProgressBar } from "./progress-bar";

export type StudyCard = Pick<Card, "id" | "front" | "back">;

const actions = "mt-6 grid grid-cols-2 gap-3";

// `cards` is copied into the session when it starts. Saving an answer refreshes this
// page's props with the new order, but the running session keeps its own queue.
export function StudySession({ deckId, cards }: { deckId: string; cards: StudyCard[] }) {
  const [state, dispatch] = useReducer(studyReducer<StudyCard>, cards, startSession);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const revealedAt = useRef<number | null>(null);
  const card = currentCard(state);

  function reveal() {
    revealedAt.current = Date.now();
    dispatch({ type: "reveal" });
  }

  async function grade(correct: boolean) {
    if (!card || !canGrade(revealedAt.current, Date.now())) return;
    setSaving(true);
    setError(null);
    const result = await answerCard(card.id, correct);
    setSaving(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    revealedAt.current = null;
    dispatch({ type: "grade", correct });
  }

  if (!card) {
    return (
      <section className="mt-6" aria-labelledby="summary-heading">
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 rounded-xl bg-card px-6 py-10 text-center shadow-[0_16px_40px_-16px_rgb(35_48_46/0.25)] sm:min-h-[320px]">
          <h2 id="summary-heading" className="font-read text-3xl font-semibold">
            Session complete
          </h2>
          <p className="text-lg">
            You got {state.right} right and missed {state.wrong}.
          </p>
        </div>
        <div className={actions}>
          <button type="button" className={primaryButton} onClick={() => dispatch({ type: "restart", cards })}>
            Study again
          </button>
          <Link href={`/decks/${deckId}`} className={secondaryButton}>
            Back to deck
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-6" aria-label="Study card">
      <ProgressBar position={state.index + 1} total={state.queue.length} />
      <FlipCard key={card.id} front={card.front} back={card.back} flipped={state.revealed} onFlip={reveal} />
      {/* "Got it" appears where "Show answer" was; canGrade ignores the second click of a double-click. */}
      {state.revealed ? (
        <div key="grade" className={actions}>
          <button type="button" className={primaryButton} disabled={saving} onClick={() => grade(true)}>
            Got it
          </button>
          <button type="button" className={secondaryButton} disabled={saving} onClick={() => grade(false)}>
            Missed it
          </button>
        </div>
      ) : (
        <div key="reveal" className="mt-6">
          <button type="button" className={`${primaryButton} w-full`} onClick={reveal}>
            Show answer
          </button>
        </div>
      )}
      <div aria-live="polite" className="mt-3">
        {saving && <p className={muted}>Saving…</p>}
        {!saving && error && <p className={alert}>{error}</p>}
      </div>
    </section>
  );
}
