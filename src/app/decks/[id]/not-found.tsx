import Link from "next/link";

export default function DeckNotFound() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold">Deck not found</h1>
      <p className="mt-2 text-sm opacity-70">
        This deck doesn&apos;t exist. It may have been mistyped or removed.
      </p>
      <Link href="/" className="mt-6 inline-block underline-offset-4 hover:underline">
        ← Back to all decks
      </Link>
    </main>
  );
}
