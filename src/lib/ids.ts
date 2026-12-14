// Canonical 8-4-4-4-12 hex form, as Postgres returns it. Checked before querying
// so a malformed id in a URL shows "not found" instead of a database error.
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value: string): boolean {
  return UUID_PATTERN.test(value);
}
