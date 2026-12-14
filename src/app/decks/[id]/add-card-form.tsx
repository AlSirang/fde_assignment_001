"use client";

import { useActionState } from "react";
import { createCard, type CreateCardState } from "@/app/actions";

const initialState: CreateCardState = {
  errors: {},
  values: { front: "", back: "" },
  attempt: 0,
};

const inputClass = "mt-1 w-full rounded border border-gray-300 px-3 py-2";

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    createCard.bind(null, deckId),
    initialState,
  );
  const { errors, values } = state;

  return (
    <form action={formAction} className="mt-8 space-y-3" noValidate>
      <h2 className="text-lg font-semibold">Add card</h2>
      <div>
        <label htmlFor="card-front" className="block text-sm font-medium">
          Front (question)
        </label>
        <input
          key={`front-${state.attempt}`}
          id="card-front"
          name="front"
          type="text"
          defaultValue={values.front}
          aria-invalid={errors.front ? true : undefined}
          aria-describedby="card-front-error"
          className={inputClass}
        />
        <p id="card-front-error" aria-live="polite" className="mt-1 text-sm text-red-600">
          {errors.front}
        </p>
      </div>
      <div>
        <label htmlFor="card-back" className="block text-sm font-medium">
          Back (answer)
        </label>
        <input
          key={`back-${state.attempt}`}
          id="card-back"
          name="back"
          type="text"
          defaultValue={values.back}
          aria-invalid={errors.back ? true : undefined}
          aria-describedby="card-back-error"
          className={inputClass}
        />
        <p id="card-back-error" aria-live="polite" className="mt-1 text-sm text-red-600">
          {errors.back}
        </p>
      </div>
      <p aria-live="polite" className="text-sm text-red-600">
        {errors.form}
      </p>
      <button
        type="submit"
        disabled={pending}
        className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Adding…" : "Add card"}
      </button>
    </form>
  );
}
