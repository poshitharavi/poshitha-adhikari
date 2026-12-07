/** Timing for the hero greeter. Plain module so server and client components can share it. */
export const START_MS = 500;
export const TYPE_MS = 90; // greeting, one character
export const INTRO_MS = 38; // intro sentence, one character
export const DELETE_MS = 45;
export const LINE_PAUSE_MS = 300;
export const HOLD_MS = 2200; // how long each greeting stays
export const HINT_DELAY_MS = 1200; // pause after the intro before the scroll hint types
export const HINT_MS = 70; // scroll hint, one character

/** Splits text into what a reader sees as characters, so Sinhala and Tamil letters type cleanly. */
export function graphemes(text: string, lang: string): string[] {
  try {
    return Array.from(new Intl.Segmenter(lang, { granularity: "grapheme" }).segment(text), (s) => s.segment);
  } catch {
    return Array.from(text);
  }
}
