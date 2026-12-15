// "Card X of N" with a thin bar showing how far through the session you are.
export function ProgressBar({ position, total }: { position: number; total: number }) {
  const percent = Math.round(((position - 1) / total) * 100);
  return (
    <div className="mb-4">
      <p className="text-sm text-muted tabular-nums" aria-live="polite">
        Card {position} of {total}
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10" aria-hidden>
        <div className="h-full bg-pine transition-[width] duration-300" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
