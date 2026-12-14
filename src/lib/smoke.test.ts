import { describe, expect, it } from "vitest";
import { APP_NAME } from "@/lib/app-name";

describe("test setup", () => {
  it("runs tests and resolves the @/ import alias", () => {
    expect(APP_NAME).toBe("StudySprint");
  });
});
