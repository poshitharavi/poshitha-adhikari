"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { years, type Workplace } from "@/data/experience";
import { BodyPortal } from "./body-portal";
import { TransitionLink } from "./page-transition";

export type RecordRow = Workplace & { readonly count: number; readonly href: string };

/**
 * The workplaces as rows of a record (Experience). With a mouse, the hovered row's photo follows
 * the pointer a little behind it and tilts with its speed; moving to another row wipes the next
 * photo up over the last. On touch screens each row carries a small photo instead. The marker
 * sweep on hover is CSS (`.xp-row`, globals.css). Reduced motion: the photo follows exactly,
 * without tilt.
 */
export function ExperienceRecord({ rows }: { rows: readonly RecordRow[] }) {
  const [active, setActive] = useState<number | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0, r: 0 });
  const placed = useRef(false);
  const raf = useRef(0);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = () => {
      // Looked up each frame: the frame is portalled to <body>, so it mounts after this effect.
      const el = frame.current;
      if (!el) {
        raf.current = 0;
        return;
      }
      const p = pos.current;
      const t = target.current;
      const k = still ? 1 : 0.16;
      const dx = (t.x - p.x) * k;
      p.x += dx;
      p.y += (t.y - p.y) * k;
      p.r += ((still ? 0 : Math.max(-14, Math.min(14, dx * 0.6))) - p.r) * 0.12;
      el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) rotate(${p.r}deg)`;
      const moving = Math.abs(t.x - p.x) + Math.abs(t.y - p.y) + Math.abs(p.r) > 0.1;
      raf.current = moving ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.current = { x: e.clientX, y: e.clientY };
      if (!placed.current) {
        // First move: start where the pointer is, not flying in from the corner.
        pos.current = { x: e.clientX, y: e.clientY, r: 0 };
        placed.current = true;
      }
      if (!raf.current) raf.current = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div className="pt-8" onPointerLeave={() => setActive(null)}>
      <div
        aria-hidden
        className="tech-label hidden grid-cols-[3rem_minmax(0,3fr)_minmax(0,1.2fr)_minmax(0,1.3fr)_minmax(0,1.5fr)_6rem] gap-6 px-4 pb-4 text-paper/45 md:grid"
      >
        <span>No.</span>
        <span>Company</span>
        <span>Years</span>
        <span>Role</span>
        <span>Field</span>
        <span className="text-right">Projects</span>
      </div>

      <ul className="border-t border-paper/15">
        {rows.map((w, i) => (
          <li key={w.id} className="border-b border-paper/15">
            <TransitionLink
              href={w.href}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onFocus={() => setActive(null)}
              className="xp-row group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 px-4 py-5 text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper md:grid-cols-[3rem_minmax(0,3fr)_minmax(0,1.2fr)_minmax(0,1.3fr)_minmax(0,1.5fr)_6rem] md:gap-x-6 md:py-4"
            >
              {/* Touch screens: a small photo in the row. */}
              <span className="relative col-start-1 row-span-2 row-start-1 size-14 overflow-hidden rounded-md bg-ink-raised md:hidden [@media(hover:hover)_and_(pointer:fine)]:hidden">
                <Image src={w.image.src} alt="" fill sizes="56px" className="object-cover" />
              </span>
              <span className="tech-label hidden text-paper/50 transition-colors duration-300 group-hover:text-ink/60 group-focus-visible:text-ink/60 md:block">
                {String(rows.length - i).padStart(2, "0")}
              </span>
              <span className="truncate font-display text-3xl max-md:col-start-2 max-md:row-start-1 leading-none uppercase transition-colors lg:text-[2.75rem] duration-300 group-hover:text-ink group-focus-visible:text-ink">
                {w.company}
              </span>
              <span className="font-display text-xl uppercase transition-colors duration-300 group-hover:text-ink group-focus-visible:text-ink max-md:col-start-2 max-md:row-start-2 max-md:font-sans max-md:text-xs max-md:tracking-widest max-md:text-paper/60 lg:text-2xl">
                {years(w)}
                <span className="md:hidden"> · {w.role}</span>
              </span>
              <span className="caps hidden text-paper/80 transition-colors duration-300 group-hover:text-ink group-focus-visible:text-ink md:block">
                {w.role}
              </span>
              <span className="hidden flex-col md:flex">
                <span className="caps text-paper/80 transition-colors duration-300 group-hover:text-ink group-focus-visible:text-ink">{w.field}</span>
                <span className="tech-label text-paper/45 transition-colors duration-300 group-hover:text-ink/60 group-focus-visible:text-ink/60">{w.place}</span>
              </span>
              <span className="row-span-2 inline-flex items-center justify-end gap-2 max-md:col-start-3 max-md:row-start-1 md:row-span-1">
                <span className="font-display text-2xl tabular-nums transition-colors duration-300 group-hover:text-ink group-focus-visible:text-ink lg:text-3xl">
                  {String(w.count).padStart(2, "0")}
                </span>
                <svg
                  aria-hidden
                  viewBox="0 0 16 16"
                  className="size-4 -rotate-45 text-paper/50 transition duration-500 ease-out-expo group-hover:rotate-0 group-hover:text-ink group-focus-visible:rotate-0 group-focus-visible:text-ink"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
                <span className="sr-only">
                  {w.count === 1 ? "project" : "projects"}, {w.field}, {w.place}. See the projects
                </span>
              </span>
            </TransitionLink>
          </li>
        ))}
      </ul>

      {/* With a mouse: the hovered workplace's photo, following the pointer (on <body>, see BodyPortal). */}
      <BodyPortal>
        <div
          ref={frame}
          aria-hidden
          className="pointer-events-none fixed top-0 left-0 z-30 hidden [@media(hover:hover)_and_(pointer:fine)]:block"
        >
          <div
            data-show={active !== null ? "" : undefined}
            className="xp-frame relative h-72 w-56 overflow-hidden rounded-lg bg-ink-raised shadow-2xl lg:h-80 lg:w-64"
          >
            {rows.map((w, i) => (
              <div key={w.id} data-on={active === i ? "" : undefined} className="xp-photo absolute inset-0">
                <Image src={w.image.src} alt="" fill sizes="256px" loading="eager" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </BodyPortal>
    </div>
  );
}
