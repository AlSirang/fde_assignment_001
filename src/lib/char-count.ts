// "160/200" once a field is at 80% of its limit, otherwise nothing.
export function charCountHint(length: number, max: number): string | null {
  return length >= max * 0.8 ? `${length}/${max}` : null;
}
