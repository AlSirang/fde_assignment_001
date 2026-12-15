// Length limits shared by the forms (client) and validation (server).
// Kept apart from validation.ts so client components don't pull in the word filter.
export const DECK_NAME_MAX = 100;
export const CARD_FIELD_MAX = 200;
