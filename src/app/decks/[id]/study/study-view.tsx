import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/app/breadcrumbs";
import { emptyState } from "@/app/ui";
import { buildStudyQueue } from "@/lib/leitner";
import { loadDeckWithCards } from "@/lib/queries";
import { LoadError } from "../load-error";
import { StudySession, type StudyCard } from "./study-session";

export async function StudyView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await loadDeckWithCards(id);
  if (result.status === "not-found") notFound();
  if (result.status === "error") return <LoadError />;
  const { deck, cards } = result;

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
