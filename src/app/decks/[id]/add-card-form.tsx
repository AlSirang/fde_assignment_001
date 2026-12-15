"use client";

import { useActionState } from "react";
import { createCard, type CreateCardState } from "@/app/actions";
import { LimitedInput } from "@/app/limited-input";
import { alert, label, primaryButton } from "@/app/ui";
import { CARD_FIELD_MAX } from "@/lib/validation";

const initialState: CreateCardState = {
  errors: {},
  values: { front: "", back: "" },
  attempt: 0,
};

const fields = [
  { name: "front", label: "Front (question)" },
  { name: "back", label: "Back (answer)" },
] as const;

// The server action, bound to this deck, is the form action itself, so the form
// also posts before the page's JavaScript has loaded.
export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    createCard.bind(null, deckId),
    initialState,
  );
  const { errors, values } = state;

  return (
    <form action={formAction} className="mt-8 rounded-lg border border-line bg-card p-5" noValidate>
      <h2 className="text-xl font-bold">Add a card</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={`card-${field.name}`} className={`mb-1 ${label}`}>
              {field.label}
            </label>
            <LimitedInput
              key={`${field.name}-${state.attempt}`}
              id={`card-${field.name}`}
              name={field.name}
              max={CARD_FIELD_MAX}
              defaultValue={values[field.name]}
              error={errors[field.name]}
            />
          </div>
        ))}
      </div>
      <div aria-live="polite">{errors.form && <p className={`mt-4 ${alert}`}>{errors.form}</p>}</div>
      <button type="submit" disabled={pending} className={`mt-4 ${primaryButton}`}>
        {pending ? "Adding…" : "Add card"}
      </button>
    </form>
  );
}
