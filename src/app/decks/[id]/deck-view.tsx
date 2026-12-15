import { notFound } from "next/navigation";
import { loadDeckWithCards } from "@/lib/queries";
import { AddCardForm } from "./add-card-form";
import { LoadError } from "./load-error";
import { StudyButton } from "./study-button";

export async function DeckView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await loadDeckWithCards(id);
  if (result.status === "not-found") notFound();
  if (result.status === "error") return <LoadError />;
  const { deck, cards } = result;

  return (
    <>
      <div className="mt-6 flex items-start justify-between gap-4">
        <h1 className="text-3xl font-bold break-words">{deck.name}</h1>
        <StudyButton deckId={deck.id} cardCount={cards.length} />
      </div>
      <AddCardForm deckId={deck.id} />

      <h2 className="mt-10 mb-3 text-xl font-semibold">Cards ({cards.length})</h2>
      {cards.length === 0 ? (
        <p className="text-sm opacity-70">No cards yet. Add your first one above.</p>
      ) : (
        <ul className="divide-y divide-gray-200 rounded border border-gray-200">
          {cards.map((card) => (
            <li key={card.id} className="flex items-start gap-4 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="font-medium break-words">{card.front}</p>
                <p className="mt-1 text-sm opacity-70 break-words">{card.back}</p>
              </div>
              <span className="shrink-0 rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-700">
                Box {card.box}
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

