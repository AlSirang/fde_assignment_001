import Link from "next/link";
import { muted, primaryButton } from "@/app/ui";

export default function DeckNotFound() {
  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight">Deck not found</h1>
      <p className={`mt-2 ${muted}`}>
        This deck doesn&apos;t exist. The link may be mistyped, or the deck was removed.
      </p>
      <Link href="/" className={`mt-6 ${primaryButton}`}>
        Go to all decks
      </Link>
    </>
  );
}
