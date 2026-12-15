import { describe, expect, it } from "vitest";
import { GRADE_DELAY_MS, canGrade } from "@/lib/grade-guard";

describe("canGrade", () => {
  it("blocks grading when the answer has not been revealed", () => {
    expect(canGrade(null, 10_000)).toBe(false);
  });

  it("blocks a grade that lands right after the reveal, like a double-click", () => {
    expect(canGrade(1_000, 1_000 + 150)).toBe(false);
  });

  it("blocks a grade just before the delay is over", () => {
    expect(canGrade(1_000, 1_000 + GRADE_DELAY_MS - 1)).toBe(false);
  });

  it("allows a grade once the delay is over", () => {
    expect(canGrade(1_000, 1_000 + GRADE_DELAY_MS)).toBe(true);
  });

  it("waits at least as long as the card takes to flip", () => {
    expect(GRADE_DELAY_MS).toBeGreaterThanOrEqual(400);
  });
});
