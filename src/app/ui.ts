// Shared Tailwind classes, so every page is built from the same pieces.

export const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

const buttonBase = `inline-flex min-h-12 items-center justify-center rounded-lg px-5 py-2 font-bold transition-colors disabled:cursor-not-allowed ${focusRing}`;

export const primaryButton = `${buttonBase} bg-pine text-white hover:bg-pine-dark disabled:bg-muted/40`;

export const secondaryButton = `${buttonBase} border-2 border-pine bg-card text-pine hover:bg-pine/5 disabled:opacity-50`;

export const label = "block text-sm font-bold";

export const input = `min-h-12 w-full rounded-lg border border-field bg-card px-3 py-2 text-ink placeholder:text-muted/80 aria-invalid:border-2 aria-invalid:border-danger ${focusRing}`;

export const fieldError = "mt-1 text-sm font-bold text-danger";

export const alert =
  "rounded-lg border border-danger/40 bg-danger/5 px-4 py-3 text-sm font-bold text-danger";

export const emptyState =
  "rounded-lg border-2 border-dashed border-line px-4 py-8 text-center text-muted";

export const textLink = `rounded font-bold text-pine underline underline-offset-4 hover:text-pine-dark ${focusRing}`;

export const sheet = "divide-y divide-line rounded-lg border border-line bg-card";

export const muted = "text-sm text-muted";
