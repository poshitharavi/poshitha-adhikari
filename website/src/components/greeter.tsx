"use client";

import { useEffect, useState } from "react";
import {
  DELETE_MS,
  HINT_DELAY_MS,
  HINT_MS,
  HOLD_MS,
  INTRO_MS,
  LINE_PAUSE_MS,
  START_MS,
  TYPE_MS,
  graphemes,
} from "@/lib/greeter";

/** The rolling word's cell: every word stacked in one grid cell, clipped at the edges. */
const ROLL: React.CSSProperties = {
  display: "inline-grid",
  justifyItems: "start",
  verticalAlign: "bottom",
  overflow: "clip",
  paddingBottom: "0.15em",
  marginBottom: "-0.15em",
};
const CELL: React.CSSProperties = { gridArea: "1 / 1", whiteSpace: "nowrap" };

type Greeting = { readonly text: string; readonly lang: string; readonly label: string };

/** Blinking ink text cursor. Solid while typing, blinks while waiting. */
function Caret({ idle }: { idle: boolean }) {
  return <span className="typer-caret" data-idle={idle || undefined} />;
}

/**
 * Hero greeter: a cursor types the first greeting, then two lines ("I'm a senior full stack
 * engineer" / "turning ideas into products."), then a "Scroll down" hint at the bottom of the
 * screen. After that it cycles the greeting through other languages forever, and with each new
 * greeting the last word rolls up to the next one (web apps, mobile apps, ...).
 * Decorative (aria-hidden): the hero's h1 carries the full text for screen readers and search.
 * Reduced motion: shows the English greeting, both lines and the hint, no typing or rolling.
 */
export function Greeter({
  greetings,
  intro,
  lead,
  words,
  hint,
}: {
  greetings: readonly Greeting[];
  intro: string;
  lead: string;
  words: readonly string[];
  hint: string;
}) {
  const first = `${lead} ${words[0]}`;
  const total = intro.length + 1 + first.length; // both lines, typed as one run
  const [index, setIndex] = useState(0);
  const [greet, setGreet] = useState("");
  const [typed, setTyped] = useState(0);
  const [line, setLine] = useState<1 | 2>(1);
  const [idle, setIdle] = useState(true);
  const [turn, setTurn] = useState(0); // how many times the last word has rolled
  const [hinted, setHinted] = useState(0); // characters of the hint typed
  const [hintTyping, setHintTyping] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let alive = true;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = setTimeout(resolve, ms);
      });

    const typeGreeting = async (g: Greeting) => {
      const parts = graphemes(`${g.text},`, g.lang);
      for (let i = 1; i <= parts.length && alive; i++) {
        setGreet(parts.slice(0, i).join(""));
        await wait(TYPE_MS);
      }
    };
    const deleteGreeting = async (g: Greeting) => {
      const parts = graphemes(`${g.text},`, g.lang);
      for (let i = parts.length - 1; i >= 0 && alive; i--) {
        setGreet(parts.slice(0, i).join(""));
        await wait(DELETE_MS);
      }
    };

    const run = async () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        await wait(0);
        setGreet(`${greetings[0].text},`);
        setTyped(total);
        setLine(2);
        setHinted(hint.length);
        return;
      }

      await wait(START_MS);
      setIdle(false);
      await typeGreeting(greetings[0]);

      await wait(LINE_PAUSE_MS);
      setLine(2);
      for (let i = 1; i <= total && alive; i++) {
        setTyped(i);
        await wait(INTRO_MS);
      }

      // The instruction types itself at the bottom while the intro rests.
      setIdle(true);
      await wait(HINT_DELAY_MS);
      setHintTyping(true);
      for (let i = 1; i <= hint.length && alive; i++) {
        setHinted(i);
        await wait(HINT_MS);
      }
      setHintTyping(false);

      let current = 0;
      while (alive) {
        setIdle(true);
        await wait(HOLD_MS);
        if (!alive) break;
        setLine(1);
        setIdle(false);
        await deleteGreeting(greetings[current]);
        current = (current + 1) % greetings.length;
        setIndex(current);
        setTurn((t) => t + 1);
        await typeGreeting(greetings[current]);
      }
    };

    run();
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [greetings, total, hint]);

  const g = greetings[index];
  const done = typed === total;
  const introShown = intro.slice(0, typed);
  const skillStart = intro.length + 1;
  const skillShown = first.slice(0, Math.max(0, typed - skillStart));
  const typingIntro = line === 2 && typed <= intro.length;
  const typingSkill = line === 2 && typed > intro.length;

  return (
    <div aria-hidden className="flex flex-col items-center text-center">
      <p key={index} className="eyebrow reveal text-ink/70">
        {g.label}
      </p>

      <p lang={g.lang} className="display-1 mt-2 text-ink">
        {greet || "​"}
        {line === 1 && <Caret idle={idle} />}
      </p>

      {/* Each line stacks an invisible copy of its longest text under the visible one, so nothing
          shifts while typing or rolling. */}
      <div className="intro mt-4 flex max-w-[680px] flex-col text-balance text-ink lg:mt-6">
        <p className="grid">
          <span className="invisible col-start-1 row-start-1">{intro}</span>
          <span className="col-start-1 row-start-1">
            {introShown}
            {typingIntro && <Caret idle={false} />}
          </span>
        </p>
        <p className="grid">
          <span className="invisible col-start-1 row-start-1">
            {lead} {words.reduce((a, b) => (b.length > a.length ? b : a))}
          </span>
          {done ? (
            <span className="col-start-1 row-start-1">
              {lead}{" "}
              {/* Every word stacked invisibly sets the width; the current one slides up into view. */}
              {/* Layout is inline so the stack can never come apart, even with a stale stylesheet. */}
              <span className="role-roll" style={ROLL}>
                {words.map((w) => (
                  <span key={w} className="invisible" style={CELL}>
                    {w}
                  </span>
                ))}
                <span
                  key={turn}
                  className={turn > 0 ? "role-in font-semibold text-ink" : "font-semibold text-ink"}
                  style={CELL}
                >
                  {words[turn % words.length]}
                  {turn === 0 && <Caret idle />}
                </span>
              </span>
            </span>
          ) : (
            <span className="col-start-1 row-start-1">
              {skillShown}
              {typingSkill && <Caret idle={false} />}
            </span>
          )}
        </p>
      </div>

      {/* The instruction, typed at the bottom of the screen. */}
      <p className="eyebrow absolute inset-x-0 bottom-6 text-ink/70 lg:bottom-8">
        {hint.slice(0, hinted) || "​"}
        {hintTyping && <Caret idle={false} />}
      </p>
    </div>
  );
}
