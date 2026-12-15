import { describe, expect, it } from "vitest";
import { validateCard, validateDeckName } from "@/lib/validation";

describe("validateDeckName", () => {
  it("accepts a valid name and returns it trimmed", () => {
    expect(validateDeckName("  Spanish ")).toEqual({
      ok: true,
      value: "Spanish",
    });
  });

  it("rejects an empty name", () => {
    expect(validateDeckName("")).toEqual({
      ok: false,
      errors: { name: "Deck name is required." },
    });
  });

  it("rejects a whitespace-only name as empty", () => {
    expect(validateDeckName("   \t ")).toEqual({
      ok: false,
      errors: { name: "Deck name is required." },
    });
  });

  it("accepts a name of exactly 100 characters", () => {
    const name = "a".repeat(100);
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
  });

  it("rejects a name of 101 characters", () => {
    expect(validateDeckName("a".repeat(101))).toEqual({
      ok: false,
      errors: { name: "Deck name must be 100 characters or fewer." },
    });
  });

  it("measures length after trimming", () => {
    const name = "a".repeat(100);
    expect(validateDeckName(`  ${name}  `)).toEqual({ ok: true, value: name });
  });
});

describe("validateCard", () => {
  it("accepts a valid card and returns both fields trimmed", () => {
    expect(validateCard({ front: "  hola ", back: " hello  " })).toEqual({
      ok: true,
      value: { front: "hola", back: "hello" },
    });
  });

  it("rejects an empty front", () => {
    expect(validateCard({ front: "", back: "hello" })).toEqual({
      ok: false,
      errors: { front: "Front is required." },
    });
  });

  it("rejects a whitespace-only back as empty", () => {
    expect(validateCard({ front: "hola", back: "   " })).toEqual({
      ok: false,
      errors: { back: "Back is required." },
    });
  });

  it("reports an error for each invalid field", () => {
    expect(validateCard({ front: " ", back: "" })).toEqual({
      ok: false,
      errors: { front: "Front is required.", back: "Back is required." },
    });
  });

  it("accepts a front and back of exactly 200 characters", () => {
    const text = "a".repeat(200);
    expect(validateCard({ front: text, back: text })).toEqual({
      ok: true,
      value: { front: text, back: text },
    });
  });

  it("rejects a front of 201 characters", () => {
    expect(validateCard({ front: "a".repeat(201), back: "hello" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer." },
    });
  });

  it("rejects a back of 201 characters", () => {
    expect(validateCard({ front: "hola", back: "a".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer." },
    });
  });

  it("measures length after trimming", () => {
    const text = "a".repeat(200);
    expect(validateCard({ front: `  ${text}  `, back: ` ${text} ` })).toEqual({
      ok: true,
      value: { front: text, back: text },
    });
  });
});

describe("blocked words", () => {
  it("rejects a deck name with an offensive word, without repeating it", () => {
    expect(validateDeckName("shit deck")).toEqual({
      ok: false,
      errors: { name: "This name includes a word that isn't allowed. Please choose another." },
    });
  });

  it("still accepts an innocent deck name that contains a blocked word", () => {
    expect(validateDeckName("Scunthorpe history")).toEqual({ ok: true, value: "Scunthorpe history" });
  });

  it("rejects an offensive word on the front of a card", () => {
    expect(validateCard({ front: "fuck", back: "fine" })).toEqual({
      ok: false,
      errors: { front: "The front includes a word that isn't allowed. Please reword it." },
    });
  });

  it("rejects an offensive word on the back of a card", () => {
    expect(validateCard({ front: "fine", back: "you b1tch" })).toEqual({
      ok: false,
      errors: { back: "The back includes a word that isn't allowed. Please reword it." },
    });
  });

  it("reports a missing side before a blocked word", () => {
    expect(validateCard({ front: "", back: "shit" })).toEqual({
      ok: false,
      errors: {
        front: "Front is required.",
        back: "The back includes a word that isn't allowed. Please reword it.",
      },
    });
  });
});
