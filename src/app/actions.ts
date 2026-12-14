"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { validateDeckName } from "@/lib/validation";

// `name` is what the input should show next; `attempt` changes on every submit
// so the form can remount its input with that value.
export type CreateDeckState = { error: string | null; name: string; attempt: number };

export async function createDeck(
  prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const raw = formData.get("name");
  const name = typeof raw === "string" ? raw : "";
  const attempt = prev.attempt + 1;

  const result = validateDeckName(name);
  if (!result.ok) {
    return { error: result.errors.name ?? "Invalid deck name.", name, attempt };
  }

  const { error } = await db().from("decks").insert({ name: result.value });
  if (error) {
    console.error("createDeck failed:", error.message);
    return { error: "Could not create deck. Please try again.", name, attempt };
  }

  revalidatePath("/");
  return { error: null, name: "", attempt };
}
