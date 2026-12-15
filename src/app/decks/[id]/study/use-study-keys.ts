"use client";

import { useEffect, useRef } from "react";
import { studyKeyAction, type StudyKeyAction } from "@/lib/study-keys";

// Listens for the study shortcuts (Space/Enter flip, 1 got it, 2 missed it) on the
// whole page while a card is showing. `onAction` may change every render.
export function useStudyKeys(
  active: boolean,
  revealed: boolean,
  onAction: (action: StudyKeyAction) => void,
) {
  const latest = useRef(onAction);
  useEffect(() => {
    latest.current = onAction;
  });

  useEffect(() => {
    if (!active) return;
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target instanceof Element ? event.target : null;
      const action = studyKeyAction(
        {
          key: event.key,
          hasModifier: event.ctrlKey || event.metaKey || event.altKey,
          inTextField: !!target?.closest("input, textarea, select, [contenteditable='true']"),
          onControl: !!target?.closest("button, a"),
        },
        revealed,
      );
      if (!action || event.repeat) return;
      event.preventDefault(); // Space would otherwise scroll the page
      latest.current(action);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, revealed]);
}
