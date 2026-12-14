import { describe, expect, it } from "vitest";
import { isUuid } from "@/lib/ids";

describe("isUuid", () => {
  it("accepts a UUID as Postgres generates it", () => {
    expect(isUuid("3f2b8c1e-9a4d-4e7b-8c2a-1d5e6f7a8b9c")).toBe(true);
  });

  it.each([
    ["a short word", "abc"],
    ["an empty string", ""],
    ["a UUID with extra characters", "3f2b8c1e-9a4d-4e7b-8c2a-1d5e6f7a8b9cx"],
    ["a UUID with a non-hex character", "3f2b8c1e-9a4d-4e7b-8c2a-1d5e6f7a8b9g"],
    ["a UUID without dashes", "3f2b8c1e9a4d4e7b8c2a1d5e6f7a8b9c"],
  ])("rejects %s", (_label, value) => {
    expect(isUuid(value)).toBe(false);
  });
});
