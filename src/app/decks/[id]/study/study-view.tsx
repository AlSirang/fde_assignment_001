import Link from "next/link";
import { notFound } from "next/navigation";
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
      <Link href={`/decks/${deck.id}`} className="text-sm underline-offset-4 hover:underline">
        ← Back to deck
      </Link>
      <h1 className="mt-6 text-2xl font-bold break-words">Studying: {deck.name}</h1>
      {queue.length === 0 ? (
        <p className="mt-6 text-sm opacity-70">This deck has no cards to study yet.</p>
      ) : (
        <StudySession deckId={deck.id} cards={queue} />
      )}
    </>
  );
}
