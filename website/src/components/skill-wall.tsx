"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Skill } from "@/data/skills";
import { BodyPortal } from "./body-portal";
import { TransitionLink } from "./page-transition";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Skills as a wall of words (owner's pick over a sideways strip, a poster per skill or an orbit):
 * every skill in Anton, filling the screen, each lighting up as it scrolls into view. With a mouse,
 * pointing at a word sweeps the site's white marker across it and a card with its line, picture
 * and examples follows the pointer (like Experience's photo). Clicking or tapping a word (or Enter
 * on it) pins the card at the bottom of the screen, with links to the projects; Escape, the close
 * button or a click elsewhere closes it. Reduced motion: words are lit from the start and the card
 * follows without lag.
 */
export function SkillWall({ items, hint }: { items: readonly Skill[]; hint: { mouse: string; touch: string } }) {
  const [hover, setHover] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const wall = useRef<HTMLUListElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Words light up as they come into view, a row at a time from left to right.
  useEffect(() => {
    const el = wall.current;
    if (!el) return;
    const words = [...el.querySelectorAll<HTMLElement>("[data-word]")];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const w of words) w.dataset.lit = "";
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const shown = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
        shown.sort((a, b) => words.indexOf(a) - words.indexOf(b));
        shown.forEach((w, k) => {
          w.style.setProperty("--lit-delay", `${k * 110}ms`);
          w.dataset.lit = "";
          io.unobserve(w);
        });
      },
      { rootMargin: "0px 0px -22% 0px" },
    );
    for (const w of words) io.observe(w);
    return () => io.disconnect();
  }, []);

  // The hover card follows the pointer with a little lag and tilt, flipping left near the edge.
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0, r: 0 };
    let placed = false;
    let raf = 0;
    const tick = () => {
      const el = float.current; // portalled to <body>, so looked up when needed
      if (!el) {
        raf = 0;
        return;
      }
      const k = still ? 1 : 0.18;
      const dx = (target.x - pos.x) * k;
      pos.x += dx;
      pos.y += (target.y - pos.y) * k;
      pos.r += ((still ? 0 : Math.max(-8, Math.min(8, dx * 0.4))) - pos.r) * 0.12;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${pos.r}deg)`;
      const moving = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) + Math.abs(pos.r) > 0.1;
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      const el = float.current;
      if (e.pointerType !== "mouse" || !el) return;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const x = e.clientX + 28 + w > window.innerWidth ? e.clientX - 28 - w : e.clientX + 28;
      const y = Math.min(Math.max(e.clientY - h / 2, 16), window.innerHeight - h - 16);
      target.x = x;
      target.y = y;
      if (!placed) {
        pos.x = x;
        pos.y = y;
        placed = true;
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // A pinned card closes on Escape or a click outside it and the wall.
  useEffect(() => {
    if (pinned === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPinned(null);
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !wall.current?.contains(t)) setPinned(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [pinned]);

  const shown = pinned === null ? hover : null;

  return (
    <div className="pt-12 lg:pt-16" onPointerLeave={() => setHover(null)}>
      <p className="tech-label flex items-center gap-3 pb-8 text-paper/50">
        <span aria-hidden className="h-px w-8 bg-paper/30" />
        <span className="[@media(hover:none)]:hidden">{hint.mouse}</span>
        <span className="hidden [@media(hover:none)]:inline">{hint.touch}</span>
      </p>

      <ul
        ref={wall}
        className="flex flex-wrap items-baseline gap-x-[0.3em] gap-y-[0.32em] pt-[0.3em] font-display text-[clamp(2.25rem,5.4vw,5.75rem)] leading-[0.95] uppercase"
      >
        {items.map((s, i) => (
          <li key={s.id} className="flex items-baseline gap-x-[0.35em]">
            <button
              type="button"
              data-word
              data-on={hover === i || pinned === i ? "" : undefined}
              aria-expanded={pinned === i}
              aria-controls="skill-card"
              onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}
              onClick={() => setPinned(pinned === i ? null : i)}
              className="sw-word group relative cursor-pointer px-[0.06em] text-left uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
            >
              <span className="tech-label absolute -top-1 left-[0.1em] -translate-y-full font-sans text-[0.6rem] tracking-widest text-paper/45 normal-case transition-colors group-data-[on]:text-paper/70 lg:text-[0.7rem]">
                {pad(i + 1)} · {s.kind}
              </span>
              {s.name}
            </button>
            {i < items.length - 1 && (
              <span aria-hidden className="text-[0.5em] text-paper/20">
                /
              </span>
            )}
          </li>
        ))}
      </ul>

      {/* On <body> (BodyPortal): fixed to the screen, not to the animated Projects sheet. */}
      <BodyPortal>
        {/* With a mouse: the pointed skill's card, following the pointer. Decorative copy of the pinned card. */}
        <div
          ref={float}
          aria-hidden
          className="pointer-events-none fixed top-0 left-0 z-30 hidden [@media(hover:hover)_and_(pointer:fine)]:block"
        >
          <div data-show={shown !== null ? "" : undefined} className="sw-float w-80">
            {shown !== null && <Card skill={items[shown]} n={shown + 1} />}
          </div>
        </div>

        {/* Clicked or tapped: the card pinned at the bottom of the screen, with links. */}
        <div
          ref={panel}
          id="skill-card"
          role="region"
          aria-label={pinned !== null ? `${items[pinned].name}: where it was proven` : "Skill details"}
          aria-live="polite"
          className="pointer-events-none fixed inset-x-4 bottom-4 z-40 max-h-[80svh] overflow-y-auto sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[26rem]"
        >
          {pinned !== null && (
            <div key={pinned} className="sw-pinned pointer-events-auto">
              <Card skill={items[pinned]} n={pinned + 1} links onClose={() => setPinned(null)} />
            </div>
          )}
        </div>
      </BodyPortal>
    </div>
  );
}

function Card({ skill, n, links = false, onClose }: { skill: Skill; n: number; links?: boolean; onClose?: () => void }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-paper/15 bg-ink-raised/95 shadow-[0_30px_80px_rgba(0,0,0,0.7)] backdrop-blur">
      <div className="relative aspect-[16/7] bg-ink sm:aspect-[16/9]">
        <Image src={skill.image} alt="" fill sizes="416px" className="object-cover" />
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-ink/70 text-paper backdrop-blur transition-colors hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-paper"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        )}
      </div>
      <div className="flex flex-col gap-3 p-5">
        <p className="tech-label text-paper/50">
          {pad(n)} · {skill.kind}
        </p>
        <p className="font-display text-3xl leading-none text-paper uppercase">{skill.name}</p>
        <p className="body text-pretty text-paper/80">{skill.line}</p>
        <div className="border-t border-paper/10 pt-3">
          {links && skill.example.href ? (
            <TransitionLink
              href={skill.example.href}
              className="group/ex flex flex-col gap-1 focus-visible:outline-2 focus-visible:outline-paper"
            >
              <Example example={skill.example} />
              <span className="tech-label inline-flex items-center gap-2 pt-1 text-paper/50 group-hover/ex:text-paper">
                Open the project
                <span aria-hidden>→</span>
              </span>
            </TransitionLink>
          ) : (
            <div className="flex flex-col gap-1">
              <Example example={skill.example} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Example({ example }: { example: Skill["example"] }) {
  return (
    <>
      <span className="tech-label text-accent-light">{example.where}</span>
      <span className="body text-pretty text-paper/75">{example.text}</span>
    </>
  );
}
