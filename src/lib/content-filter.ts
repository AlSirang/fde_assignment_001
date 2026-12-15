import {
  asteriskCensorStrategy,
  DataSet,
  englishDataset,
  englishRecommendedTransformers,
  keepStartCensorStrategy,
  pattern,
  RegExpMatcher,
  TextCensor,
} from "obscenity";

// English offensive-word filter for text that other people will see. Server-only
// in practice: import it from validation.ts, never from a client component.
// obscenity catches disguises (sh1t, fuuuck, fvck) and has a whitelist so
// innocent words like "Scunthorpe" or "assessment" still pass.

// Words with a normal meaning in study content (biology, history, law, names,
// animals, Latin). Swear words and slurs stay blocked.
const STUDY_WORDS = new Set([
  "anal", "anus", "penis", "vagina", "semen", "sex", "ejaculate", "orgasm",
  "incest", "bestiality", "rape", "masturbate", "scat",
  "ass", "bastard", "cock", "cum", "dick", "tit", "pussy", "prick", "hooker",
]);

const dataset = new DataSet<{ originalWord: string }>()
  .addAll(englishDataset)
  .removePhrasesIf((phrase) => STUDY_WORDS.has(phrase.metadata?.originalWord ?? ""))
  // Spellings the dataset misses.
  .addPhrase((phrase) => phrase.setMetadata({ originalWord: "phuck" }).addPattern(pattern`|phuck`));

const matcher = new RegExpMatcher({
  ...dataset.build(),
  ...englishRecommendedTransformers,
});

// Four or more single letters split by spaces, dots, dashes, etc.: "f u c k", "s.h.i.t".
// Shorter runs are left alone: they are usually initials or notation ("X Y Z").
const SPELLED_OUT = /(?<![\p{L}\p{N}])\p{L}(?:[\s.\-_*+|/\\]+\p{L}){3,}(?![\p{L}\p{N}])/gu;

// "f u c k" -> "fuck", leaving normal words alone, so spelled-out words are caught too.
function joinSpelledOut(text: string): string {
  return text.replace(SPELLED_OUT, (run) => run.replace(/[^\p{L}]/gu, ""));
}

// "fuck you" -> "f*** you": keeps the first letter so the text still reads.
const censor = new TextCensor().setStrategy(keepStartCensorStrategy(asteriskCensorStrategy()));

export function containsBlockedWord(text: string): boolean {
  if (matcher.hasMatch(text)) return true;
  const joined = joinSpelledOut(text);
  return joined !== text && matcher.hasMatch(joined);
}

// For showing text that was saved before the filter existed: masks each blocked
// word, including spelled-out ones ("f u c k" -> "f * * *"), and leaves the rest.
export function censorBlockedWords(text: string): string {
  const spelledOut = text.replace(SPELLED_OUT, (run) => {
    if (!matcher.hasMatch(run.replace(/[^\p{L}]/gu, ""))) return run;
    let first = true;
    return run.replace(/\p{L}/gu, (letter) => (first ? ((first = false), letter) : "*"));
  });
  return censor.applyTo(spelledOut, matcher.getAllMatches(spelledOut));
}
