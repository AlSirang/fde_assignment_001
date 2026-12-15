import { Suspense } from "react";
import { muted } from "@/app/ui";
import { StudyView } from "./study-view";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <Suspense fallback={<p className={muted}>Loading cards…</p>}>
      <StudyView params={params} />
    </Suspense>
  );
}
