import Link from "next/link";
import { primaryButton } from "@/app/ui";

// A link can't be disabled, so an empty deck gets a real disabled button instead.
export function StudyButton({ deckId, cardCount }: { deckId: string; cardCount: number }) {
  if (cardCount === 0) {
    return (
      <div className="flex flex-col items-start gap-1 sm:items-end">
        <button type="button" disabled aria-describedby="study-hint" className={primaryButton}>
          Study
        </button>
        <p id="study-hint" className="text-sm text-ink-soft">
          Add a card to start studying
        </p>
      </div>
    );
  }
  return (
    <Link href={`/decks/${deckId}/study`} className={primaryButton}>
      Study {cardCount} {cardCount === 1 ? "card" : "cards"}
    </Link>
  );
}
