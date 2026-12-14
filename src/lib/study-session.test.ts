import { describe, expect, it } from "vitest";
import {
  currentCard,
  startSession,
  studyReducer,
  type StudyState,
} from "@/lib/study-session";

type Card = { id: string };

function answerAll(state: StudyState<Card>, grades: boolean[]): StudyState<Card> {
  return grades.reduce(
    (s, correct) => studyReducer(studyReducer(s, { type: "reveal" }), { type: "grade", correct }),
    state,
  );
}

const cards: Card[] = [{ id: "a" }, { id: "b" }, { id: "c" }];

describe("studyReducer", () => {
  it("starts on the first card with the answer hidden and no score", () => {
    expect(startSession(cards)).toEqual({
      queue: cards,
      index: 0,
      revealed: false,
      right: 0,
      wrong: 0,
    });
  });

  it("reveals the answer of the current card", () => {
    const state = studyReducer(startSession(cards), { type: "reveal" });
    expect(state.revealed).toBe(true);
    expect(state.index).toBe(0);
  });

  it("ignores a grade before the answer is shown", () => {
    const start = startSession(cards);
    expect(studyReducer(start, { type: "grade", correct: true })).toEqual(start);
  });

  it("counts a correct grade and moves to the next card with its answer hidden", () => {
    const revealed = studyReducer(startSession(cards), { type: "reveal" });
    expect(studyReducer(revealed, { type: "grade", correct: true })).toEqual({
      queue: cards,
      index: 1,
      revealed: false,
      right: 1,
      wrong: 0,
    });
  });

  it("counts a missed grade", () => {
    const revealed = studyReducer(startSession(cards), { type: "reveal" });
    const state = studyReducer(revealed, { type: "grade", correct: false });
    expect([state.right, state.wrong]).toEqual([0, 1]);
  });

  it("shows the card at the current position", () => {
    const state = answerAll(startSession(cards), [true]);
    expect(currentCard(state)).toEqual({ id: "b" });
  });

  it("finishes after every card has been graded once", () => {
    const done = answerAll(startSession(cards), [true, false, true]);
    expect(currentCard(done)).toBeNull();
    expect([done.right, done.wrong]).toEqual([2, 1]);
  });

  it("ignores reveal and grade once the session is finished", () => {
    const done = answerAll(startSession(cards), [true, true, true]);
    expect(studyReducer(done, { type: "reveal" })).toEqual(done);
    expect(answerAll(done, [false])).toEqual(done);
  });

  it("restarts with the newly ordered cards and a clean score", () => {
    const done = answerAll(startSession(cards), [false, true, true]);
    const reordered: Card[] = [{ id: "b" }, { id: "c" }, { id: "a" }];
    expect(studyReducer(done, { type: "restart", cards: reordered })).toEqual({
      queue: reordered,
      index: 0,
      revealed: false,
      right: 0,
      wrong: 0,
    });
  });
});
