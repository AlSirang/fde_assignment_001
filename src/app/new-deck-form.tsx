"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "@/app/actions";

const initialState: CreateDeckState = { error: null, name: "", attempt: 0 };

export function NewDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} className="mt-8" noValidate>
      <label htmlFor="deck-name" className="block text-sm font-medium">
        New deck
      </label>
      <div className="mt-1 flex gap-2">
        <input
          key={state.attempt}
          id="deck-name"
          name="name"
          type="text"
          defaultValue={state.name}
          placeholder="e.g. Spanish verbs"
          aria-invalid={state.error ? true : undefined}
          aria-describedby="deck-name-error"
          className="flex-1 rounded border border-gray-300 px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
        >
          {pending ? "Creating…" : "Create"}
        </button>
      </div>
      <p id="deck-name-error" aria-live="polite" className="mt-1 text-sm text-red-600">
        {state.error}
      </p>
    </form>
  );
}
