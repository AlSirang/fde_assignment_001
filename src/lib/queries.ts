import "server-only";
import { db, type Card, type Deck } from "@/lib/db";
import { censorBlockedWords } from "@/lib/content-filter";
import { isUuid } from "@/lib/ids";

export type DeckWithCards =
  | { status: "ok"; deck: Deck; cards: Card[] }
  | { status: "not-found" }
  | { status: "error" };

// Loads a deck and its cards (oldest first). Malformed ids are "not-found",
// so they never reach Postgres as an invalid uuid.
export async function loadDeckWithCards(id: string): Promise<DeckWithCards> {
  if (!isUuid(id)) return { status: "not-found" };

  const { data: deck, error: deckError } = await db()
    .from("decks")
    .select("id, name, created_at")
    .eq("id", id)
    .maybeSingle<Deck>();
  if (deckError) return failed("deck", deckError.message);
  if (!deck) return { status: "not-found" };

  const { data: cards, error } = await db()
    .from("cards")
    .select("id, deck_id, front, back, box, created_at")
    .eq("deck_id", id)
    .order("created_at", { ascending: true })
    .returns<Card[]>();
  if (error) return failed("cards", error.message);

  // Text saved before the word filter existed is masked on the way out.
  return {
    status: "ok",
    deck: { ...deck, name: censorBlockedWords(deck.name) },
    cards: (cards ?? []).map((card) => ({
      ...card,
      front: censorBlockedWords(card.front),
      back: censorBlockedWords(card.back),
    })),
  };
}

function failed(what: string, message: string): DeckWithCards {
  console.error(`Loading ${what} failed:`, message);
  return { status: "error" };
}
