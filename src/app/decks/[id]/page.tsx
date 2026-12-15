import { Suspense } from "react";
import { Breadcrumbs } from "@/app/breadcrumbs";
import { muted } from "@/app/ui";
import { DeckView } from "./deck-view";

// Not async: the static shell renders at once; the deck streams in behind Suspense.
export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <Suspense
      fallback={
        <>
          <Breadcrumbs trail={[{ label: "All decks", href: "/" }]} />
          <p className={`mt-6 ${muted}`}>Loading deck…</p>
        </>
      }
    >
      <DeckView params={params} />
    </Suspense>
  );
}
