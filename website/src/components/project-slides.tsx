"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Slide } from "@/data/work";
import { ShotImage } from "./ui/shot-image";

/** How long a slide stays before the next one, while the slides play by themselves. */
const SLIDE_MS = 6500;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A project as a few slides to click through: tabs on the left (a row on phones), the stage on
 * the right with a small picture, or the delivery method drawn as phases, beside a few lines.
 * The slides play by themselves while on screen, with a progress line in the active tab; a click,
 * a key or the pointer resting on them stops that. Arrow keys move between tabs. Under reduced
 * motion nothing plays and slides change without movement (globals.css, project slides).
 */
export function ProjectSlides({ slides }: { slides: readonly Slide[] }) {
  const id = useId();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Play only while on screen, and never under reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // stays not visible: never plays
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = auto && visible && !paused;
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [playing, active, slides.length]);

  // Phones: keep the active tab in view in the scrolling tab row (sideways only, never the page).
  useEffect(() => {
    const tab = tabs.current[active];
    const list = tab?.parentElement;
    if (!tab || !list || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - 24, behavior: "smooth" });
  }, [active]);

  const choose = (i: number, focus = false) => {
    setAuto(false);
    setActive(i);
    if (focus) tabs.current[i]?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    };
    if (e.key in keys) {
      e.preventDefault();
      choose((active + keys[e.key] + slides.length) % slides.length, true);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      choose(e.key === "Home" ? 0 : slides.length - 1, true);
    }
  };

  return (
    <section
      ref={root}
      aria-label="The project, slide by slide"
      className="slides reveal grid gap-8 [--reveal-delay:440ms] lg:grid-cols-12 lg:gap-8"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div
        role="tablist"
        aria-orientation="vertical"
        onKeyDown={onKey}
        className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] lg:col-span-3 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
      >
        {slides.map((slide, i) => {
          const on = i === active;
          return (
            <button
              key={slide.label}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`${id}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={on ? 0 : -1}
              onClick={() => choose(i)}
              className={`slide-tab label relative flex shrink-0 items-center gap-3 overflow-hidden rounded-full border px-4 py-3 text-left transition-colors duration-300 ease-out-expo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper lg:rounded-none lg:border-0 lg:border-l lg:py-4 lg:pl-5 ${
                on ? `border-accent text-paper ${auto ? "lg:border-paper/20" : ""}` : "border-paper/20 text-paper/50 hover:text-paper/80"
              }`}
            >
              <span className={on ? "text-accent-light" : ""}>{pad(i + 1)}</span>
              {slide.label}
              {on && auto ? (
                <span
                  key={active}
                  aria-hidden
                  className="slide-progress"
                  style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: playing ? "running" : "paused" }}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="grid lg:col-span-9">
        {slides.map((slide, i) => {
          const on = i === active;
          return (
            <div
              key={slide.label}
              id={`${id}-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${i}`}
              data-active={on || undefined}
              inert={!on}
              className="slide grid items-center gap-8 [grid-area:1/1] md:grid-cols-12"
            >
              <div className="slide-visual md:col-span-7">
                {slide.method ? (
                  <ol aria-label={`${slide.method.name} phases`} className="flex flex-col gap-3 py-4">
                    {slide.method.phases.map((phase, p) => (
                      <li
                        key={phase}
                        className="slide-phase label w-fit rounded-full border border-paper/25 px-5 py-3 text-paper"
                        style={{ marginLeft: `${p * 12}%`, "--phase": `${150 + p * 140}ms` } as React.CSSProperties}
                      >
                        <span className="text-paper/50">{pad(p + 1)}</span> {phase}
                      </li>
                    ))}
                  </ol>
                ) : slide.shot ? (
                  <ShotImage shot={slide.shot} sizes="(min-width: 1024px) 40vw, 90vw" />
                ) : null}
              </div>
              <div className="slide-text flex flex-col gap-4 md:col-span-5">
                <p className="eyebrow text-accent-light">
                  {pad(i + 1)} / {pad(slides.length)}
                </p>
                <h2 className="display-3 text-balance text-paper">{slide.title}</h2>
                <p className="body-lg text-pretty text-paper/75">{slide.text}</p>
                {slide.points ? (
                  <ul className="flex flex-col gap-3 pt-2">
                    {slide.points.map((point) => (
                      <li key={point} className="body flex gap-3 text-pretty text-paper/75">
                        <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
