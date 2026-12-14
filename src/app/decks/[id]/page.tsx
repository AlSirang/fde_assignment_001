import Link from "next/link";
import { Suspense } from "react";
import { DeckView } from "./deck-view";

// Not async: the static shell renders at once; the deck streams in behind Suspense.
export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-16">
      <Link href="/" className="text-sm underline-offset-4 hover:underline">
        ← All decks
      </Link>
      <Suspense fallback={<p className="mt-6 text-sm opacity-70">Loading deck…</p>}>
        <DeckView params={params} />
      </Suspense>
    </main>
  );
}
