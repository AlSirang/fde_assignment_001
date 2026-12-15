import { Suspense } from "react";
import { DeckList } from "@/app/deck-list";
import { NewDeckForm } from "@/app/new-deck-form";
import { muted } from "@/app/ui";

export default function Home() {
  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight">Your decks</h1>
      <p className={`mt-2 ${muted}`}>
        Cards you know move up a box. Cards you miss go back to box 1.
      </p>

      <NewDeckForm />

      <Suspense fallback={<p className={`mt-8 ${muted}`}>Loading decks…</p>}>
        <DeckList />
      </Suspense>
    </>
  );
}
