import Link from "next/link";
import { focusRing } from "./ui";

export function SiteHeader() {
  return (
    <header className="border-b border-rule bg-card">
      <div className="mx-auto w-full max-w-2xl px-6 py-4">
        <Link href="/" className={`rounded text-xl font-bold tracking-tight ${focusRing}`}>
          StudySprint
        </Link>
      </div>
    </header>
  );
}
