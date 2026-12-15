"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { primaryButton, secondaryButton } from "@/app/ui";

// End of a session: the score, and a way to go again or leave.
export function StudySummary({
  deckId,
  right,
  wrong,
  onRestart,
}: {
  deckId: string;
  right: number;
  wrong: number;
  onRestart: () => void;
}) {
  const againRef = useRef<HTMLButtonElement>(null);
  useEffect(() => againRef.current?.focus(), []);

  return (
    <section className="mt-6" aria-labelledby="summary-heading">
      <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 rounded-xl bg-card px-6 py-10 text-center shadow-[0_16px_40px_-16px_rgb(35_48_46/0.25)] sm:min-h-[320px]">
        <h2 id="summary-heading" className="text-3xl font-bold tracking-tight">
          Session complete
        </h2>
        <p className="text-lg" aria-live="polite">
          You got {right} right and missed {wrong}.
        </p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button ref={againRef} type="button" className={primaryButton} onClick={onRestart}>
          Study again
        </button>
        <Link href={`/decks/${deckId}`} className={secondaryButton}>
          Back to deck
        </Link>
      </div>
    </section>
  );
}
