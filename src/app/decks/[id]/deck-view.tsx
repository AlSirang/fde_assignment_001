import { notFound } from "next/navigation";
import { BoxPips } from "@/app/box-pips";
import { Breadcrumbs } from "@/app/breadcrumbs";
import { emptyState, muted, sheet } from "@/app/ui";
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
      <Breadcrumbs trail={[{ label: "All decks", href: "/" }, { label: deck.name }]} />
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <h1 className="min-w-0 text-4xl font-bold tracking-tight break-words">{deck.name}</h1>
        <StudyButton deckId={deck.id} cardCount={cards.length} />
      </div>

      <AddCardForm deckId={deck.id} />

      <h2 className="mt-12 text-xl font-bold">Cards ({cards.length})</h2>
      {cards.length > 0 && (
        <p className={`mt-1 mb-3 ${muted}`}>
          The bars show each card&apos;s box, from 1 (comes back often) to 5 (well known).
        </p>
      )}
      {cards.length === 0 ? (
        <p className={`mt-3 ${emptyState}`}>No cards yet. Add your first one above.</p>
      ) : (
        <ul className={sheet}>
          {cards.map((card) => (
            <li key={card.id} className="flex items-start gap-4 px-4 py-3">
              <div className="min-w-0 flex-1 font-read">
                <p className="text-lg font-semibold break-words">{card.front}</p>
                <p className="mt-1 text-muted break-words">{card.back}</p>
              </div>
              <span className="mt-2">
                <BoxPips box={card.box} />
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
