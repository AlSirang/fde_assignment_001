"use client"; // Error boundaries must be Client Components

import Link from "next/link";
import { useEffect } from "react";
import { muted, primaryButton, textLink } from "./ui";

// Shown inside the normal header when a page fails to load, or a save can't reach
// the server. "Try again" reloads the page, so it shows whatever did get saved.
export default function AppError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error("Page failed:", error);
  }, [error]);

  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight">Something went wrong</h1>
      <p className={`mt-2 ${muted}`}>
        StudySprint couldn&apos;t finish loading or saving. Check your connection, then try again.
        Reloading shows anything that was already saved, so check before adding it again.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="button" onClick={() => retry()} className={primaryButton}>
          Try again
        </button>
        <Link href="/" className={textLink}>
          Go to all decks
        </Link>
      </div>
    </>
  );
}
