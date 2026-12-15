"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { isUuid } from "@/lib/ids";
import { nextBox } from "@/lib/leitner";
import { validateCard, validateDeckName } from "@/lib/validation";

function textField(formData: FormData, key: string): string {
  const raw = formData.get(key);
  return typeof raw === "string" ? raw : "";
}

const CHECK_VIOLATION = "23514";

// `name` is what the input should show next; `attempt` changes on every submit
// so the form can remount its input with that value.
export type CreateDeckState = { error: string | null; name: string; attempt: number };

export async function createDeck(
  prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const name = textField(formData, "name");
  const attempt = prev.attempt + 1;

  const result = validateDeckName(name);
  if (!result.ok) {
    return { error: result.errors.name ?? "Invalid deck name.", name, attempt };
  }

  const { error } = await db().from("decks").insert({ name: result.value });
  if (error?.code === CHECK_VIOLATION) {
    // The database's own limit (decks_name_check) is stricter than validateDeckName.
    console.error("createDeck rejected by decks_name_check:", error.message);
    return { error: "This deck name is too long. Try a shorter name.", name, attempt };
  }
  if (error) {
    console.error("createDeck failed:", error.message);
    return { error: "Could not create deck. Please try again.", name, attempt };
  }

  revalidatePath("/");
  return { error: null, name: "", attempt };
}

// Same remount trick as CreateDeckState: `values` refill the inputs after an error.
export type CreateCardState = {
  errors: { front?: string; back?: string; form?: string };
  values: { front: string; back: string };
  attempt: number;
};

const FOREIGN_KEY_VIOLATION = "23503";
const DECK_GONE = "This deck no longer exists.";

// Bound to the deck id by the form; the id still comes from the client, so check it.
export async function createCard(
  deckId: string,
  prev: CreateCardState,
  formData: FormData,
): Promise<CreateCardState> {
  const values = { front: textField(formData, "front"), back: textField(formData, "back") };
  const attempt = prev.attempt + 1;

  if (!isUuid(deckId)) {
    return { errors: { form: DECK_GONE }, values, attempt };
  }
  const result = validateCard(values);
  if (!result.ok) {
    return { errors: result.errors, values, attempt };
  }

  const { error } = await db()
    .from("cards")
    .insert({ deck_id: deckId, front: result.value.front, back: result.value.back });
  if (error) {
    if (error.code === FOREIGN_KEY_VIOLATION) {
      return { errors: { form: DECK_GONE }, values, attempt };
    }
    console.error("createCard failed:", error.message);
    return { errors: { form: "Could not add card. Please try again." }, values, attempt };
  }

  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/"); // the deck list shows card counts
  return { errors: {}, values: { front: "", back: "" }, attempt };
}

const SAVE_FAILED = "Could not save your answer. Please try again.";

// The browser sends only which card and whether it was right; the server reads
// the current box and computes the new one, so a client can't set any box it likes.
export async function answerCard(
  cardId: string,
  correct: boolean,
): Promise<{ error: string | null }> {
  if (!isUuid(cardId) || typeof correct !== "boolean") {
    return { error: SAVE_FAILED };
  }

  const { data: card, error: readError } = await db()
    .from("cards")
    .select("box, deck_id")
    .eq("id", cardId)
    .maybeSingle<{ box: number; deck_id: string }>();
  if (readError || !card) {
    console.error("answerCard read failed:", readError?.message ?? "card not found");
    return { error: readError ? SAVE_FAILED : "This card no longer exists." };
  }

  const { error } = await db()
    .from("cards")
    .update({ box: nextBox(card.box, correct) })
    .eq("id", cardId);
  if (error) {
    console.error("answerCard update failed:", error.message);
    return { error: SAVE_FAILED };
  }

  revalidatePath(`/decks/${card.deck_id}`);
  revalidatePath(`/decks/${card.deck_id}/study`);
  revalidatePath("/"); // the deck list shows box-1 counts
  return { error: null };
}
