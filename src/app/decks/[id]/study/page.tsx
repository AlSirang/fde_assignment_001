import { Suspense } from "react";
import { StudyView } from "./study-view";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-16">
      <Suspense fallback={<p className="text-sm opacity-70">Loading cards…</p>}>
        <StudyView params={params} />
      </Suspense>
    </main>
  );
}
