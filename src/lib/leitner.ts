export const MAX_BOX = 5;

export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : 1;
}

type Queueable = { box: number; created_at: string };

export function buildStudyQueue<T extends Queueable>(cards: T[]): T[] {
  return [...cards].sort(
    (a, b) => a.box - b.box || Date.parse(a.created_at) - Date.parse(b.created_at),
  );
}
