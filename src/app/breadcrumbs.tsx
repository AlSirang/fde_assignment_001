import Link from "next/link";
import { textLink } from "./ui";

export type Crumb = { label: string; href?: string };

// The trail back up to the deck list; the last crumb is the current page.
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        {trail.map((crumb, i) => (
          <li key={i} className="flex min-w-0 items-center gap-2">
            {i > 0 && (
              <span aria-hidden className="text-muted">
                /
              </span>
            )}
            {crumb.href ? (
              <Link href={crumb.href} title={crumb.label} dir="auto" className={`block max-w-[16rem] truncate ${textLink}`}>
                {crumb.label}
              </Link>
            ) : (
              <span aria-current="page" title={crumb.label} dir="auto" className="block max-w-[16rem] truncate text-muted">
                {crumb.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
