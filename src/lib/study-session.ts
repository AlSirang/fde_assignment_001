export type StudyState<C> = {
  queue: C[];
  index: number;
  revealed: boolean;
  right: number;
  wrong: number;
};

export type StudyAction<C> =
  | { type: "reveal" }
  | { type: "grade"; correct: boolean }
  | { type: "restart"; cards: C[] };

export function startSession<C>(cards: C[]): StudyState<C> {
  return { queue: cards, index: 0, revealed: false, right: 0, wrong: 0 };
}

export function studyReducer<C>(state: StudyState<C>, action: StudyAction<C>): StudyState<C> {
  switch (action.type) {
    case "reveal":
      if (currentCard(state) === null) return state;
      return { ...state, revealed: true };
    case "grade":
      if (!state.revealed) return state;
      return {
        ...state,
        index: state.index + 1,
        revealed: false,
        right: state.right + (action.correct ? 1 : 0),
        wrong: state.wrong + (action.correct ? 0 : 1),
      };
    case "restart":
      return startSession(action.cards);
  }
}

// The card being studied, or null once every card has been graded.
export function currentCard<C>(state: StudyState<C>): C | null {
  return state.queue[state.index] ?? null;
}
