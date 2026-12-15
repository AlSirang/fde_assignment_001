import { describe, expect, it } from "vitest";
import { studyKeyAction, type StudyKey } from "@/lib/study-keys";

const key = (k: string, extra: Partial<StudyKey> = {}): StudyKey => ({
  key: k,
  hasModifier: false,
  inTextField: false,
  onControl: false,
  ...extra,
});

describe("studyKeyAction", () => {
  it("flips the card with Space or Enter while the question shows", () => {
    expect(studyKeyAction(key(" "), false)).toBe("reveal");
    expect(studyKeyAction(key("Enter"), false)).toBe("reveal");
  });

  it("grades with 1 (got it) and 2 (missed it) once the answer shows", () => {
    expect(studyKeyAction(key("1"), true)).toBe("got");
    expect(studyKeyAction(key("2"), true)).toBe("missed");
  });

  it("does not grade before the answer shows", () => {
    expect(studyKeyAction(key("1"), false)).toBeNull();
    expect(studyKeyAction(key("2"), false)).toBeNull();
  });

  it("does not grade with Space or Enter, so a stray key can't mark a card", () => {
    expect(studyKeyAction(key(" "), true)).toBeNull();
    expect(studyKeyAction(key("Enter"), true)).toBeNull();
  });

  it("leaves Space and Enter to a focused button or link", () => {
    expect(studyKeyAction(key(" ", { onControl: true }), false)).toBeNull();
    expect(studyKeyAction(key("Enter", { onControl: true }), false)).toBeNull();
  });

  it("still grades with 1 and 2 when a button has focus", () => {
    expect(studyKeyAction(key("1", { onControl: true }), true)).toBe("got");
  });

  it("ignores keys typed into a text field", () => {
    expect(studyKeyAction(key("1", { inTextField: true }), true)).toBeNull();
    expect(studyKeyAction(key(" ", { inTextField: true }), false)).toBeNull();
  });

  it("ignores shortcuts held with Ctrl, Cmd or Alt", () => {
    expect(studyKeyAction(key("1", { hasModifier: true }), true)).toBeNull();
    expect(studyKeyAction(key(" ", { hasModifier: true }), false)).toBeNull();
  });

  it("ignores other keys", () => {
    expect(studyKeyAction(key("a"), false)).toBeNull();
    expect(studyKeyAction(key("3"), true)).toBeNull();
  });
});
