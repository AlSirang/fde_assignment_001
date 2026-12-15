// Shared Tailwind classes, so every page is built from the same pieces.

export const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-ballpoint focus-visible:ring-offset-2 focus-visible:ring-offset-desk";

const buttonBase = `inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2 font-bold transition-colors disabled:cursor-not-allowed ${focusRing}`;

export const primaryButton = `${buttonBase} bg-ballpoint text-white hover:bg-ballpoint-dark disabled:bg-ink-soft/40 disabled:text-white`;

export const secondaryButton = `${buttonBase} border-2 border-ink/20 bg-card text-ink hover:border-ink/40 disabled:opacity-50`;

export const missedButton = `${buttonBase} border-2 border-margin bg-card text-margin hover:bg-margin/5 disabled:opacity-50`;

export const label = "block text-sm font-bold";

export const input = `w-full rounded-md border-2 border-field bg-card px-3 py-2 text-ink placeholder:text-ink-soft/70 aria-invalid:border-margin ${focusRing}`;

export const fieldError = "mt-1 text-sm font-bold text-margin";

export const alert = "border-l-4 border-margin bg-card px-4 py-3 text-sm font-bold text-margin";

export const emptyState =
  "rounded-md border-2 border-dashed border-rule px-4 py-6 text-center text-ink-soft";

export const textLink = `rounded font-bold text-ballpoint underline underline-offset-4 hover:text-ballpoint-dark ${focusRing}`;

export const sheet = "divide-y divide-rule overflow-hidden rounded-md border border-rule bg-card";

export const muted = "text-sm text-ink-soft";
