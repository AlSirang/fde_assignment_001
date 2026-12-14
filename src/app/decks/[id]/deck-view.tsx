import { notFound } from "next/navigation";
import { db, type Card, type Deck } from "@/lib/db";
import { isUuid } from "@/lib/ids";
import { AddCardForm } from "./add-card-form";

export async function DeckView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const { data: deck, error: deckError } = await db()
    .from("decks")
    .select("id, name, created_at")
    .eq("id", id)
    .maybeSingle<Deck>();
  if (deckError) return <LoadError what="deck" message={deckError.message} />;
  if (!deck) notFound();

  const { data, error } = await db()
    .from("cards")
    .select("id, deck_id, front, back, box, created_at")
    .eq("deck_id", id)
    .order("created_at", { ascending: true });
  if (error) return <LoadError what="cards" message={error.message} />;
  const cards = (data ?? []) as Card[];

  return (
    <>
      <h1 className="mt-6 text-3xl font-bold break-words">{deck.name}</h1>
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

function LoadError({ what, message }: { what: string; message: string }) {
  console.error(`Loading ${what} failed:`, message);
  return <p className="mt-6 text-sm text-red-600">Could not load this {what}. Please refresh.</p>;
}
