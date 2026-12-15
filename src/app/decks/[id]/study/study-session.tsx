"use client";

import Link from "next/link";
import { useReducer, useState } from "react";
import { answerCard } from "@/app/actions";
import { alert, missedButton, muted, primaryButton, secondaryButton } from "@/app/ui";
import type { Card } from "@/lib/db";
import { currentCard, startSession, studyReducer } from "@/lib/study-session";
import { IndexCard } from "./index-card";

export type StudyCard = Pick<Card, "id" | "front" | "back">;

const actions = "mt-6 flex flex-col gap-3 sm:flex-row";

// `cards` is copied into the session when it starts. Saving an answer refreshes this
// page's props with the new order, but the running session keeps its own queue.
export function StudySession({ deckId, cards }: { deckId: string; cards: StudyCard[] }) {
  const [state, dispatch] = useReducer(studyReducer<StudyCard>, cards, startSession);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const card = currentCard(state);

  async function grade(correct: boolean) {
    if (!card) return;
    setSaving(true);
    setError(null);
    const result = await answerCard(card.id, correct);
    setSaving(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    dispatch({ type: "grade", correct });
  }

  if (!card) {
    return (
      <section className="mt-6" aria-labelledby="summary-heading">
        <IndexCard
          front={<span id="summary-heading">Session complete</span>}
          back={`You got ${state.right} right and missed ${state.wrong}.`}
        />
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
      <p className={`mb-3 ${muted}`} aria-live="polite">
        Card {state.index + 1} of {state.queue.length}
      </p>
      <IndexCard key={card.id} front={card.front} back={state.revealed ? card.back : undefined} />
      {/* Distinct keys: a fresh "Got it" button, so a double-click on "Show answer" can't grade. */}
      {state.revealed ? (
        <div key="grade" className={actions}>
          <button type="button" className={`${primaryButton} sm:flex-1`} disabled={saving} onClick={() => grade(true)}>
            Got it
          </button>
          <button type="button" className={`${missedButton} sm:flex-1`} disabled={saving} onClick={() => grade(false)}>
            Missed it
          </button>
        </div>
      ) : (
        <div key="reveal" className={actions}>
          <button type="button" className={primaryButton} onClick={() => dispatch({ type: "reveal" })}>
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
