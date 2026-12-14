import { describe, expect, it } from "vitest";
import { buildStudyQueue, nextBox } from "@/lib/leitner";

describe("nextBox", () => {
  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
  ])("moves a correct answer in box %i up to box %i", (box, expected) => {
    expect(nextBox(box, true)).toBe(expected);
  });

  it("keeps a correct answer in box 5 in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it.each([1, 2, 3, 4, 5])("sends a wrong answer in box %i back to box 1", (box) => {
    expect(nextBox(box, false)).toBe(1);
  });
});

const card = (id: string, box: number, created_at: string) => ({ id, box, created_at });

describe("buildStudyQueue", () => {
  it("orders cards by box, lowest first", () => {
    const cards = [
      card("c", 3, "2026-01-01T00:00:00+00:00"),
      card("a", 1, "2026-01-02T00:00:00+00:00"),
      card("b", 2, "2026-01-03T00:00:00+00:00"),
    ];
    expect(buildStudyQueue(cards).map((c) => c.id)).toEqual(["a", "b", "c"]);
  });

  it("orders cards in the same box oldest first", () => {
    const cards = [
      card("newer", 2, "2026-03-01T10:00:00.5+00:00"),
      card("older", 2, "2026-03-01T10:00:00.25+00:00"),
      card("first", 1, "2026-05-01T00:00:00+00:00"),
    ];
    expect(buildStudyQueue(cards).map((c) => c.id)).toEqual(["first", "older", "newer"]);
  });

  it("does not modify the array it is given", () => {
    const cards = [
      card("b", 2, "2026-01-01T00:00:00+00:00"),
      card("a", 1, "2026-01-01T00:00:00+00:00"),
    ];
    const queue = buildStudyQueue(cards);
    expect(cards.map((c) => c.id)).toEqual(["b", "a"]);
    expect(queue).not.toBe(cards);
  });

  it("returns an empty queue for an empty deck", () => {
    expect(buildStudyQueue([])).toEqual([]);
  });
});
