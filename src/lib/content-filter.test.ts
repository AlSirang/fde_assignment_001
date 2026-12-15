import { describe, expect, it } from "vitest";
import { containsBlockedWord } from "@/lib/content-filter";

describe("containsBlockedWord", () => {
  it("blocks a plain offensive word", () => {
    expect(containsBlockedWord("fuck this")).toBe(true);
    expect(containsBlockedWord("what a bitch")).toBe(true);
  });

  it("ignores case", () => {
    expect(containsBlockedWord("SHIT")).toBe(true);
  });

  it("blocks common disguises", () => {
    expect(containsBlockedWord("sh1t")).toBe(true);
    expect(containsBlockedWord("f u c k")).toBe(true);
    expect(containsBlockedWord("fuuuuck")).toBe(true);
  });

  it("blocks words spelled out with dots or dashes", () => {
    expect(containsBlockedWord("f.u.c.k")).toBe(true);
    expect(containsBlockedWord("s-h-i-t happens")).toBe(true);
  });

  it("does not join ordinary short words into a match", () => {
    expect(containsBlockedWord("I am a big fan")).toBe(false);
    expect(containsBlockedWord("Vitamin A, B and C")).toBe(false);
  });

  it("allows innocent words that contain a blocked one", () => {
    for (const word of ["Scunthorpe", "assessment", "class", "cocktail", "therapist", "Dickens", "grape"]) {
      expect(containsBlockedWord(word), word).toBe(false);
    }
  });

  it("allows names, titles and words with an ordinary study meaning", () => {
    for (const text of [
      "Author of Moby Dick?", "Philip K. Dick", "blue tit", "Great tit", "summa cum laude",
      "rooster = cock", "pussy willow", "bastard file", "Ass (donkey)", "prick a balloon",
      "S E X chromosomes", "T-I-T", "Sex chromosomes are X and Y", "The penis and vagina",
      "Semen carries sperm", "scat singing", "Rugby: the hooker throws in",
    ]) {
      expect(containsBlockedWord(text), text).toBe(false);
    }
  });

  it("allows ordinary study text", () => {
    expect(containsBlockedWord("Spanish verbs")).toBe(false);
    expect(containsBlockedWord("Capital of Japan")).toBe(false);
    expect(containsBlockedWord("Mitochondria is the powerhouse of the cell")).toBe(false);
  });

  it("allows text in other scripts", () => {
    expect(containsBlockedWord("طوكيو")).toBe(false);
    expect(containsBlockedWord("東京")).toBe(false);
  });

  it("allows empty text", () => {
    expect(containsBlockedWord("")).toBe(false);
  });
});
