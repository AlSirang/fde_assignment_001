"use client";

import { useActionState } from "react";
import { createCard, type CreateCardState } from "@/app/actions";
import { alert, fieldError, input, label, primaryButton } from "@/app/ui";

const initialState: CreateCardState = {
  errors: {},
  values: { front: "", back: "" },
  attempt: 0,
};

const fields = [
  { name: "front", label: "Front (question)" },
  { name: "back", label: "Back (answer)" },
] as const;

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    createCard.bind(null, deckId),
    initialState,
  );
  const { errors, values } = state;

  return (
    <form
      action={formAction}
      className="mt-8 rounded-lg border border-line bg-card p-5"
      noValidate
    >
      <h2 className="text-xl font-bold">Add a card</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={`card-${field.name}`} className={label}>
              {field.label}
            </label>
            <input
              key={`${field.name}-${state.attempt}`}
              id={`card-${field.name}`}
              name={field.name}
              type="text"
              defaultValue={values[field.name]}
              aria-invalid={errors[field.name] ? true : undefined}
              aria-describedby={`card-${field.name}-error`}
              className={`mt-1 ${input}`}
            />
            <p id={`card-${field.name}-error`} aria-live="polite" className={fieldError}>
              {errors[field.name]}
            </p>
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
