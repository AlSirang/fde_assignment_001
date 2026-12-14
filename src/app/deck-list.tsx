import Link from "next/link";
import { connection } from "next/server";
import { db, type Deck } from "@/lib/db";

export async function DeckList() {
  await connection(); // always read fresh decks per request
  const { data, error } = await db()
    .from("decks")
    .select("id, name, created_at")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Loading decks failed:", error.message);
    return <p className="text-sm text-red-600">Could not load decks. Please refresh.</p>;
  }

  const decks = (data ?? []) as Deck[];
  if (decks.length === 0) {
    return <p className="text-sm opacity-70">No decks yet. Create your first one above.</p>;
  }

  return (
    <ul className="divide-y divide-gray-200 rounded border border-gray-200">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link href={`/decks/${deck.id}`} className="block px-4 py-3 hover:bg-gray-50">
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
