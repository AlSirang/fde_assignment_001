import { describe, expect, it } from "vitest";
import { deckSummary } from "@/lib/deck-summary";

describe("deckSummary", () => {
  it("says an empty deck has no cards", () => {
    expect(deckSummary([])).toBe("No cards yet");
  });

  it("uses the singular for one card", () => {
    expect(deckSummary([2])).toBe("1 card");
  });

  it("counts the cards in box 1", () => {
    expect(deckSummary([1, 1, 2, 3, 5])).toBe("5 cards, 2 in box 1");
  });

  it("leaves out box 1 when no card is in it", () => {
    expect(deckSummary([2, 3, 4])).toBe("3 cards");
  });

  it("counts every card when all are in box 1", () => {
    expect(deckSummary([1, 1, 1])).toBe("3 cards, 3 in box 1");
  });
});
