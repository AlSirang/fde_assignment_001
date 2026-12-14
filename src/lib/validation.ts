export type ValidationResult<T, F extends string> =
  | { ok: true; value: T }
  | { ok: false; errors: Partial<Record<F, string>> };

export const DECK_NAME_MAX = 100;

export function validateDeckName(
  name: string,
): ValidationResult<string, "name"> {
  const trimmed = name.trim();
  if (trimmed === "") {
    return { ok: false, errors: { name: "Deck name is required." } };
  }
  if (trimmed.length > DECK_NAME_MAX) {
    return {
      ok: false,
      errors: { name: `Deck name must be ${DECK_NAME_MAX} characters or fewer.` },
    };
  }
  return { ok: true, value: trimmed };
}
