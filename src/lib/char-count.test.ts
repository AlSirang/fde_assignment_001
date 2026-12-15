import { describe, expect, it } from "vitest";
import { charCountHint } from "@/lib/char-count";

describe("charCountHint", () => {
  it("stays hidden while there is plenty of room", () => {
    expect(charCountHint(0, 200)).toBeNull();
    expect(charCountHint(159, 200)).toBeNull();
  });

  it("shows the count from 80% of the limit", () => {
    expect(charCountHint(160, 200)).toBe("160/200");
    expect(charCountHint(80, 100)).toBe("80/100");
  });

  it("shows the count at the limit", () => {
    expect(charCountHint(200, 200)).toBe("200/200");
  });
});
