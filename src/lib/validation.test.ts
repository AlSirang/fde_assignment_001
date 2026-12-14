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
