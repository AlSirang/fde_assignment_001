"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "@/app/actions";
import { DECK_NAME_MAX } from "@/lib/validation";
import { LimitedInput } from "./limited-input";
import { label, primaryButton } from "./ui";

const initialState: CreateDeckState = { error: null, name: "", attempt: 0 };

// The server action is the form action itself, so the form also posts before the
// page's JavaScript has loaded. A network failure shows the app's error page.
export function NewDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} className="mt-12" noValidate>
      <label htmlFor="deck-name" className={label}>
        New deck
      </label>
      <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:items-start">
        {/* The error sits under its input on every screen size, not below the button. */}
        <div className="sm:flex-1">
          <LimitedInput
            key={state.attempt}
            id="deck-name"
            name="name"
            max={DECK_NAME_MAX}
            defaultValue={state.name}
            error={state.error}
            placeholder="e.g. Spanish verbs"
          />
        </div>
        <button type="submit" disabled={pending} className={primaryButton}>
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
    </form>
  );
}
