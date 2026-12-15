import { Breadcrumbs } from "@/app/breadcrumbs";
import { alert } from "@/app/ui";

export function LoadError() {
  return (
    <>
      <Breadcrumbs trail={[{ label: "All decks", href: "/" }]} />
      <p className={`mt-6 ${alert}`}>Could not load this deck. Refresh the page to try again.</p>
    </>
  );
}
