import Link from "next/link";
import { muted, primaryButton } from "./ui";

// Any address that isn't a page in the app.
export default function NotFound() {
  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight">Page not found</h1>
      <p className={`mt-2 ${muted}`}>
        There&apos;s nothing at this address. Check the link, or start from your decks.
      </p>
      <Link href="/" className={`mt-6 ${primaryButton}`}>
        Go to all decks
      </Link>
    </>
  );
}
