import { MAX_BOX } from "@/lib/leitner";

// A card's Leitner box as five pips, filled up to the box it is in.
export function BoxPips({ box }: { box: number }) {
  const name = `Box ${box} of ${MAX_BOX}`;
  return (
    <span className="inline-flex shrink-0 items-center gap-0.5" role="img" aria-label={name} title={name}>
      {Array.from({ length: MAX_BOX }, (_, i) => (
        <span
          key={i}
          className={`h-3 w-1.5 rounded-sm ${i < box ? "bg-ballpoint" : "border border-field bg-card"}`}
        />
      ))}
    </span>
  );
}
