import Link from "next/link";
import { connection } from "next/server";
import { alert, emptyState, focusRing, sheet } from "@/app/ui";
import { db, type Deck } from "@/lib/db";
import { censorBlockedWords } from "@/lib/content-filter";
import { deckSummary } from "@/lib/deck-summary";

type DeckRow = Deck & { cards: { box: number }[] };

export async function DeckList() {
  await connection(); // render per request, never at build time, so decks are always fresh
  const { data, error } = await db()
    .from("decks")
    .select("id, name, created_at, cards(box)")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Loading decks failed:", error.message);
    return <p className={`mt-6 ${alert}`}>Could not load decks. Refresh the page to try again.</p>;
  }

  // Names saved before the word filter existed are masked on the way out.
  const decks = ((data ?? []) as DeckRow[]).map((deck) => ({ ...deck, name: censorBlockedWords(deck.name) }));
  if (decks.length === 0) {
    return <p className={`mt-6 ${emptyState}`}>No decks yet. Name your first one below.</p>;
  }

  return (
    <ul className={`mt-6 ${sheet}`}>
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className={`flex items-center gap-4 px-4 py-4 hover:bg-paper focus-visible:ring-inset ${focusRing}`}
          >
            <span className="min-w-0 flex-1">
              <span dir="auto" className="block text-lg font-bold break-words">{deck.name}</span>
              <span className="mt-0.5 block text-sm text-muted">
                {deckSummary(deck.cards.map((card) => card.box))}
              </span>
            </span>
            <svg
              aria-hidden
              viewBox="0 0 20 20"
              className="h-5 w-5 shrink-0 text-muted"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 4l6 6-6 6" />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  );
}
