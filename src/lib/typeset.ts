/**
 * Approximate advance widths for setting a word to a measure.
 *
 * Display type that is merely "large" reads as a big paragraph. Type that is
 * set to the width of the page reads as typography. To do that in CSS alone
 * you need to know roughly how wide a word will be before it is rendered, so
 * this is a small metrics table for the lowercase grotesque used here,
 * expressed in em.
 *
 * It is deliberately approximate — within about 3% against measured Archivo —
 * because the result is clamped at both ends and a few percent of overshoot
 * on the bleeding line is the intent, not a defect.
 */

const ADVANCE: Record<string, number> = {
  i: 0.26,
  j: 0.26,
  l: 0.26,
  f: 0.36,
  t: 0.36,
  r: 0.36,
  ".": 0.28,
  ",": 0.28,
  "'": 0.24,
  "’": 0.24,
  "!": 0.28,
  ":": 0.28,
  ";": 0.28,
  "-": 0.36,
  "—": 0.9,
  " ": 0.28,
  s: 0.5,
  c: 0.5,
  z: 0.48,
  m: 0.86,
  w: 0.76,
};

/** Negative tracking used on statement-scale type, in em per character. */
const TRACKING = 0.045;

/**
 * Width of `word` in em at font-size 1. Divide the available measure by this
 * to get the font-size that makes the word span it exactly.
 */
export function advanceUnits(word: string): number {
  let sum = 0;
  for (const character of word) {
    sum += ADVANCE[character] ?? 0.56;
  }
  return Math.max(sum - word.length * TRACKING, 0.5);
}
