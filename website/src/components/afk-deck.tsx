"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { Hobby } from "@/data/beyond";
import { AfkIcon } from "./afk-icons";

/**
 * The hobbies as a deck of photo cards. From tablets up they sit in one stack that fans open as
 * the section comes into view (`.afk-fan`, needs an InView parent); pointing at a card, focusing
 * or tapping it lifts it out of the fan and shows its line below. Phones get a plain two column
 * grid with the lines under the photos. Reduced motion: the fan is open from the start.
 */
export function AfkDeck({ items, hint }: { items: readonly Hobby[]; hint: { mouse: string; touch: string } }) {
  const [active, setActive] = useState<number | null>(null);
  const n = items.length;
  const current = active === null ? null : items[active];

  return (
    <div className="pt-16 lg:pt-20">
      <ul aria-label="Hobbies" className="afk-fan relative mx-auto hidden h-[22rem] max-w-6xl md:block lg:h-[26rem]" onPointerLeave={() => setActive(null)}>
        {items.map((h, i) => {
          const o = i - (n - 1) / 2;
          return (
            <li
              key={h.id}
              data-on={active === i ? "" : undefined}
              className="afk-card absolute bottom-0 left-1/2 -ml-[5.5rem] w-[11rem] lg:-ml-[6.5rem] lg:w-[13rem]"
              style={{ "--o": o, "--o2": o * o, zIndex: active === i ? 30 : 10 - Math.abs(Math.round(o)) } as CSSProperties}
            >
              <button
                type="button"
                aria-describedby="afk-caption"
                aria-pressed={active === i}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(active === i ? null : i)}
                className="block w-full rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
              >
                <Card hobby={h} />
              </button>
            </li>
          );
        })}
      </ul>

      <div id="afk-caption" aria-live="polite" className="hidden min-h-28 flex-col items-center gap-2 pt-10 text-center md:flex">
        {current ? (
          <>
            <p className="flex items-center gap-3 font-display text-4xl leading-none text-paper uppercase lg:text-5xl">
              <AfkIcon icon={current.icon} className="size-8 lg:size-10" />
              {current.name}
            </p>
            <p className="body-lg text-paper/70">{current.line}</p>
          </>
        ) : (
          <p className="tech-label flex items-center gap-3 pt-3 text-paper/50">
            <span aria-hidden className="h-px w-8 bg-paper/30" />
            <span className="[@media(hover:none)]:hidden">{hint.mouse}</span>
            <span className="hidden [@media(hover:none)]:inline">{hint.touch}</span>
            <span aria-hidden className="h-px w-8 bg-paper/30" />
          </p>
        )}
      </div>

      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:hidden">
        {items.map((h) => (
          <li key={h.id} className="flex flex-col gap-3">
            <Card hobby={h} />
            <p className="body text-pretty text-paper/70">{h.line}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Card({ hobby }: { hobby: Hobby }) {
  return (
    <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl border border-paper/15 bg-ink-raised shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
      <Image src={hobby.image} alt="" fill sizes="(min-width: 1024px) 208px, (min-width: 768px) 176px, 50vw" className="object-cover" />
      <span className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-linear-to-t from-ink/90 to-transparent p-3 pt-12 text-paper">
        <AfkIcon icon={hobby.icon} className="size-5 shrink-0" />
        <span className="font-display text-xl leading-none uppercase">{hobby.name}</span>
      </span>
    </span>
  );
}
