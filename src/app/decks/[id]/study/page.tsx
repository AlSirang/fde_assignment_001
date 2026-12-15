import { notFound } from "next/navigation";
import { loadDeckWithCards } from "@/lib/queries";
import { LoadError } from "../load-error";
import { StudyView } from "./study-view";

// Rendered on the server: the page is sent once the study queue is built.
export default async function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  const { id } = await params;
  const result = await loadDeckWithCards(id);
  if (result.status === "not-found") notFound();
  if (result.status === "error") return <LoadError />;
  return <StudyView deck={result.deck} cards={result.cards} />;
}
