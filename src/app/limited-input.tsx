"use client";

import { useState } from "react";
import { charCountHint } from "@/lib/char-count";
import { fieldError, input } from "./ui";

// A text input with its error message and a "160/200" counter that appears near
// the limit and turns red past it. No maxLength: the browser would silently cut a
// long paste, so the server's "N characters or fewer" error explains it instead.
export function LimitedInput({
  id,
  name,
  max,
  defaultValue,
  error,
  placeholder,
}: {
  id: string;
  name: string;
  max: number;
  defaultValue: string;
  error?: string | null;
  placeholder?: string;
}) {
  const [length, setLength] = useState(defaultValue.length);
  const count = charCountHint(length, max);
  const over = length > max;

  return (
    <>
      <input
        id={id}
        name={name}
        type="text"
        dir="auto"
        defaultValue={defaultValue}
        placeholder={placeholder}
        onInput={(event) => setLength(event.currentTarget.value.length)}
        aria-invalid={error ? true : undefined}
        aria-describedby={`${id}-error`}
        className={input}
      />
      <div className="flex items-start justify-between gap-3">
        <p id={`${id}-error`} aria-live="polite" className={fieldError}>
          {error}
        </p>
        {count && (
          <p className={`mt-1 shrink-0 text-sm tabular-nums ${over ? "font-bold text-danger" : "text-muted"}`}>
            {count}
            {over && <span className="sr-only"> characters, over the limit</span>}
          </p>
        )}
      </div>
    </>
  );
}
