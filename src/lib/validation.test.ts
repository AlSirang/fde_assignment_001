import { describe, expect, it } from "vitest";
import { validateDeckName } from "@/lib/validation";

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
