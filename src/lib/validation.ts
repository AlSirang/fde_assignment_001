import { containsBlockedWord } from "./content-filter";
import { CARD_FIELD_MAX, DECK_NAME_MAX } from "./limits";

export { CARD_FIELD_MAX, DECK_NAME_MAX };

export type ValidationResult<T, F extends string> =
  | { ok: true; value: T }
  | { ok: false; errors: Partial<Record<F, string>> };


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
  if (containsBlockedWord(trimmed)) {
    return {
      ok: false,
      errors: { name: "This name includes a word that isn't allowed. Please choose another." },
    };
  }
  return { ok: true, value: trimmed };
}


export type CardInput = { front: string; back: string };

export function validateCard(
  card: CardInput,
): ValidationResult<CardInput, "front" | "back"> {
  const front = card.front.trim();
  const back = card.back.trim();
  const errors: Partial<Record<"front" | "back", string>> = {};
  const frontError = cardFieldError("Front", front);
  const backError = cardFieldError("Back", back);
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;
  if (errors.front || errors.back) return { ok: false, errors };
  return { ok: true, value: { front, back } };
}

function cardFieldError(label: string, value: string): string | undefined {
  if (value === "") return `${label} is required.`;
  if (value.length > CARD_FIELD_MAX) {
    return `${label} must be ${CARD_FIELD_MAX} characters or fewer.`;
  }
  if (containsBlockedWord(value)) {
    return `The ${label.toLowerCase()} includes a word that isn't allowed. Please reword it.`;
  }
  return undefined;
}
