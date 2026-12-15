"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "@/app/actions";
import { fieldError, input, label, primaryButton } from "@/app/ui";

const initialState: CreateDeckState = { error: null, name: "", attempt: 0 };

export function NewDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} className="mt-12" noValidate>
      <label htmlFor="deck-name" className={label}>
        New deck
      </label>
      <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:items-start">
        <div className="sm:flex-1">
          <input
            key={state.attempt}
            id="deck-name"
            name="name"
            type="text"
            defaultValue={state.name}
            placeholder="e.g. Spanish verbs"
            aria-invalid={state.error ? true : undefined}
            aria-describedby="deck-name-error"
            className={input}
          />
          {/* Under its input on every screen size, not below the button on phones. */}
          <p id="deck-name-error" aria-live="polite" className={fieldError}>
            {state.error}
          </p>
        </div>
        <button type="submit" disabled={pending} className={primaryButton}>
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
    </form>
  );
}
