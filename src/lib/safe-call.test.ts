import { describe, expect, it, vi } from "vitest";
import { NETWORK_ERROR, safeCall } from "@/lib/safe-call";

describe("safeCall", () => {
  it("returns the action's own result when it resolves", async () => {
    await expect(safeCall(async () => ({ error: null }))).resolves.toEqual({ error: null });
  });

  it("passes through an error the action returned", async () => {
    await expect(safeCall(async () => ({ error: "This card no longer exists." }))).resolves.toEqual({
      error: "This card no longer exists.",
    });
  });

  it("turns a thrown error (e.g. offline) into a plain message instead of crashing", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(
      safeCall(async () => {
        throw new TypeError("Failed to fetch");
      }),
    ).resolves.toEqual({ error: NETWORK_ERROR });
    spy.mockRestore();
  });

  it("tells the user what to do next", () => {
    expect(NETWORK_ERROR).toMatch(/connection/i);
    expect(NETWORK_ERROR).toMatch(/try again/i);
  });
});
