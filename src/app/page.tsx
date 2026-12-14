import { Suspense } from "react";
import { DeckList } from "@/app/deck-list";
import { NewDeckForm } from "@/app/new-deck-form";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold">StudySprint</h1>
      <p className="mt-2 text-sm opacity-70">Flashcards with Leitner boxes.</p>

      <NewDeckForm />

      <h2 className="mt-10 mb-3 text-xl font-semibold">Your decks</h2>
      <Suspense fallback={<p className="text-sm opacity-70">Loading decks…</p>}>
        <DeckList />
      </Suspense>
    </main>
  );
}
