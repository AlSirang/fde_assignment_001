"use client";

import Link from "next/link";
import { useReducer, useState } from "react";
import { answerCard } from "@/app/actions";
import type { Card } from "@/lib/db";
import { currentCard, startSession, studyReducer } from "@/lib/study-session";

export type StudyCard = Pick<Card, "id" | "front" | "back">;

const primary = "rounded bg-black px-4 py-2 text-white disabled:opacity-50";
const secondary = "rounded border border-gray-300 px-4 py-2 disabled:opacity-50";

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
      <section className="mt-8 rounded border border-gray-200 p-6">
        <h2 className="text-xl font-semibold">Session complete</h2>
        <p className="mt-2">
          Got it: <strong>{state.right}</strong> · Missed: <strong>{state.wrong}</strong>
        </p>
        <div className="mt-6 flex gap-3">
          <button type="button" className={primary} onClick={() => dispatch({ type: "restart", cards })}>
            Study again
          </button>
          <Link href={`/decks/${deckId}`} className={secondary}>
            Back to deck
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-8 rounded border border-gray-200 p-6">
      <p className="text-sm opacity-70">
        Card {state.index + 1} of {state.queue.length}
      </p>
      <p className="mt-4 text-xl font-medium break-words">{card.front}</p>
      {state.revealed ? (
        <>
          <p className="mt-4 border-t border-gray-200 pt-4 text-lg break-words">{card.back}</p>
          <div className="mt-6 flex gap-3">
            <button type="button" className={primary} disabled={saving} onClick={() => grade(true)}>
              Got it
            </button>
            <button type="button" className={secondary} disabled={saving} onClick={() => grade(false)}>
              Missed it
            </button>
          </div>
        </>
      ) : (
        <button type="button" className={`${primary} mt-6`} onClick={() => dispatch({ type: "reveal" })}>
          Show answer
        </button>
      )}
      <p aria-live="polite" className={`mt-3 text-sm ${saving ? "opacity-70" : "text-red-600"}`}>
        {saving ? "Saving…" : error}
      </p>
    </section>
  );
}
