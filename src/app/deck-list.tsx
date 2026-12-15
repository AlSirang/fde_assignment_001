import Link from "next/link";
import { connection } from "next/server";
import { alert, emptyState, focusRing, sheet } from "@/app/ui";
import { db, type Deck } from "@/lib/db";

export async function DeckList() {
  await connection(); // always read fresh decks per request
  const { data, error } = await db()
    .from("decks")
    .select("id, name, created_at")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Loading decks failed:", error.message);
    return <p className={`mt-8 ${alert}`}>Could not load decks. Refresh the page to try again.</p>;
  }

  const decks = (data ?? []) as Deck[];
  if (decks.length === 0) {
    return <p className={`mt-8 ${emptyState}`}>No decks yet. Name your first one above.</p>;
  }

  return (
    <ul className={`mt-8 ${sheet}`}>
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className={`block px-4 py-4 text-lg font-bold break-words hover:bg-desk/60 focus-visible:ring-inset ${focusRing}`}
          >
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
