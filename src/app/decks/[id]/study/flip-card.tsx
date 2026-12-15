import type { ReactNode } from "react";

const face =
  "flex min-h-[55vh] flex-col items-center justify-center gap-4 rounded-xl bg-card px-6 py-10 text-center shadow-[0_1px_2px_rgb(35_48_46/0.08),0_16px_40px_-16px_rgb(35_48_46/0.25)] sm:min-h-[360px] sm:px-12";

const side = "text-sm text-muted";

// The study card. Tapping it turns it over; the hidden face is out of the
// accessibility tree. Re-key it per card so a new card starts face up.
export function FlipCard({
  front,
  back,
  flipped,
  onFlip,
}: {
  front: ReactNode;
  back: ReactNode;
  flipped: boolean;
  onFlip?: () => void;
}) {
  return (
    // The "Show answer" button is the keyboard route; this click is a shortcut for touch.
    <div
      className={`flip ${!flipped && onFlip ? "cursor-pointer" : ""}`}
      data-flipped={flipped}
      onClick={!flipped ? onFlip : undefined}
    >
      <div className="flip-inner">
        <div className={`flip-front ${face}`} aria-hidden={flipped} inert={flipped}>
          <p className={side}>Question</p>
          <p dir="auto" className="font-read text-3xl leading-snug font-semibold max-w-full wrap-anywhere sm:text-4xl">{front}</p>
          {onFlip && <p className={`mt-2 ${side}`}>Tap or click the card to see the answer</p>}
        </div>
        <div className={`flip-back ${face}`} aria-hidden={!flipped} inert={!flipped}>
          {/* The question stays on the back, so you can check your answer against it. */}
          <p dir="auto" className="font-read max-w-prose text-base text-muted max-w-full wrap-anywhere sm:text-lg">{front}</p>
          <span aria-hidden className="h-px w-12 bg-line" />
          <p dir="auto" className="font-read text-2xl leading-relaxed max-w-full wrap-anywhere sm:text-3xl">{back}</p>
        </div>
      </div>
    </div>
  );
}
