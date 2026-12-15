"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "@/app/actions";
import { fieldError, input, label, primaryButton } from "@/app/ui";

const initialState: CreateDeckState = { error: null, name: "", attempt: 0 };

export function NewDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} className="mt-8" noValidate>
      <label htmlFor="deck-name" className={label}>
        New deck
      </label>
      <div className="mt-1 flex flex-col gap-2 sm:flex-row">
        <input
          key={state.attempt}
          id="deck-name"
          name="name"
          type="text"
          defaultValue={state.name}
          placeholder="e.g. Spanish verbs"
          aria-invalid={state.error ? true : undefined}
          aria-describedby="deck-name-error"
          className={`${input} sm:flex-1`}
        />
        <button type="submit" disabled={pending} className={primaryButton}>
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      <p id="deck-name-error" aria-live="polite" className={fieldError}>
        {state.error}
      </p>
    </form>
  );
}
