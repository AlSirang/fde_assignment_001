import type { ReactNode } from "react";

// A 3×5 index card: the question above the red line, the answer on the ruled lines.
export function IndexCard({ front, back }: { front: ReactNode; back?: ReactNode }) {
  return (
    <div className="rounded-sm bg-card shadow-[0_1px_0_#a9c3e6,0_12px_24px_-12px_rgb(30_42_68/0.35)]">
      <div className="border-b-2 border-margin px-6 pt-8 pb-4 sm:px-10">
        <p className="font-hand text-3xl leading-tight font-bold break-words sm:text-4xl">{front}</p>
      </div>
      <div className="ruled min-h-40 px-6 pt-0 pb-8 sm:px-10">
        {back !== undefined && (
          <p className="write-in font-hand text-2xl leading-8 break-words">{back}</p>
        )}
      </div>
    </div>
  );
}
