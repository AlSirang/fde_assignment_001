// One line for the deck list: how many cards a deck has, and how many are in box 1
// (the ones that come back most often). `boxes` is the box of each card in the deck.
export function deckSummary(boxes: number[]): string {
  if (boxes.length === 0) return "No cards yet";
  const cards = boxes.length === 1 ? "1 card" : `${boxes.length} cards`;
  const inBox1 = boxes.filter((box) => box === 1).length;
  return inBox1 > 0 ? `${cards}, ${inBox1} in box 1` : cards;
}
