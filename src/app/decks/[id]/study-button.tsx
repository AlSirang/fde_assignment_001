import Link from "next/link";

const buttonClass = "shrink-0 rounded bg-black px-4 py-2 text-white";

// A link can't be disabled, so an empty deck gets a real disabled button instead.
export function StudyButton({ deckId, cardCount }: { deckId: string; cardCount: number }) {
  if (cardCount === 0) {
    return (
      <button type="button" disabled title="Add a card to start studying" className={`${buttonClass} opacity-50`}>
        Study
      </button>
    );
  }
  return (
    <Link href={`/decks/${deckId}/study`} className={buttonClass}>
      Study
    </Link>
  );
}
