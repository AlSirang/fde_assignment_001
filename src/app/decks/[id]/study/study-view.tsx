import { Breadcrumbs } from "@/app/breadcrumbs";
import { emptyState } from "@/app/ui";
import { buildStudyQueue } from "@/lib/leitner";
import type { Card, Deck } from "@/lib/db";
import { StudySession, type StudyCard } from "./study-session";

export function StudyView({ deck, cards }: { deck: Deck; cards: Card[] }) {
  // Only what the session shows goes to the browser.
  const queue: StudyCard[] = buildStudyQueue(cards).map(({ id, front, back }) => ({ id, front, back }));

  return (
    <>
      <Breadcrumbs
        trail={[
          { label: "All decks", href: "/" },
          { label: deck.name, href: `/decks/${deck.id}` },
          { label: "Study" },
        ]}
      />
      <h1 className="sr-only">Studying {deck.name}</h1>
      {queue.length === 0 ? (
        <p className={`mt-6 ${emptyState}`}>This deck has no cards yet. Add some on the deck page.</p>
      ) : (
        <StudySession deckId={deck.id} cards={queue} />
      )}
    </>
  );
}
