export type StudyKey = {
  key: string;
  hasModifier: boolean; // Ctrl, Cmd or Alt held
  inTextField: boolean; // typing in an input or textarea
  onControl: boolean; // a button or link has focus
};

export type StudyKeyAction = "reveal" | "got" | "missed";

// Keyboard shortcuts in study mode: Space/Enter flip, 1 = got it, 2 = missed it.
// Space and Enter are left to a focused button or link, which handles them itself.
export function studyKeyAction(event: StudyKey, revealed: boolean): StudyKeyAction | null {
  if (event.hasModifier || event.inTextField) return null;
  if (!revealed) {
    const flipKey = event.key === " " || event.key === "Enter";
    return flipKey && !event.onControl ? "reveal" : null;
  }
  if (event.key === "1") return "got";
  if (event.key === "2") return "missed";
  return null;
}
