import { Fragment } from "react";

/**
 * Lusion style letter roll: when the nearest `.group` is hovered or focused, each letter slides up
 * and an identical copy rolls in from below, one letter after another (`.roll-l` in globals.css).
 * Words never break inside. Decorative only: put the plain text next to it in an `sr-only` span.
 */
export function RollText({ text }: { text: string }) {
  let n = 0;
  return (
    <span aria-hidden>
      {text.split(" ").map((word, w) => (
        <Fragment key={w}>
          {w > 0 ? " " : null}
          <span className="inline-block whitespace-nowrap">
            {[...word].map((letter, i) => (
              <span key={i} className="roll-l" style={{ "--n": n++ } as React.CSSProperties}>
                <span>{letter}</span>
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}
