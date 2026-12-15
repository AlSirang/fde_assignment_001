import { notFound } from "next/navigation";
import { loadDeckWithCards } from "@/lib/queries";
import { DeckView } from "./deck-view";
import { LoadError } from "./load-error";

// Rendered on the server: the page is sent once the deck and its cards are loaded.
// notFound() is called here, in the page itself, so the 404 page is server-rendered too.
export default async function DeckPage({ params }: PageProps<"/decks/[id]">) {
  const { id } = await params;
  const result = await loadDeckWithCards(id);
  if (result.status === "not-found") notFound();
  if (result.status === "error") return <LoadError />;
  return <DeckView deck={result.deck} cards={result.cards} />;
}
