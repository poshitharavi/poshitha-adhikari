"use client";

import { useEffect, useRef } from "react";

/** How far the circle closes on the pointer each frame (1 = glued to it). */
const FOLLOW = 0.3;

/**
 * The site's cursor, after yourcreative.com.au: a small frosted grey circle in place of the
 * arrow. Over a link or button it becomes a small white dot in a thin ring; over a project
 * (`data-cursor="view"`) it grows into a white circle with a dark arrow, and the card lights up
 * (globals.css, card glow; the light follows the pointer through --mx and --my). Text fields keep the
 * native text cursor. Mouse only, from 1024px (globals.css, cursor); elsewhere nothing renders
 * and the native cursor stays. It follows a touch behind the pointer, or exactly under reduced
 * motion.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const query = window.matchMedia("(pointer: fine) and (min-width: 64rem)");
    if (!el || !query.matches) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    let x = -100;
    let y = -100;
    let tx = x;
    let ty = y;
    let frame = 0;
    const tick = () => {
      x += (tx - x) * (still ? 1 : FOLLOW);
      y += (ty - y) * (still ? 1 : FOLLOW);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (el.dataset.state === "away") {
        x = tx;
        y = ty;
      }
      const target = e.target instanceof Element ? e.target : null;
      // A project card's light follows the pointer across its picture.
      const glow = target?.closest('[data-cursor="view"]')?.querySelector<HTMLElement>(".card-glow");
      if (glow) {
        const r = glow.getBoundingClientRect();
        glow.style.setProperty("--mx", `${e.clientX - r.left}px`);
        glow.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      el.dataset.state = target?.closest("input, textarea, select, [contenteditable]")
        ? "away"
        : target?.closest('[data-cursor="view"]')
          ? "view"
          : target?.closest("a, button, [role='tab'], label, summary")
            ? "link"
            : "idle";
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      el.dataset.state = "away";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      root.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="site-cursor" data-state="away">
      <span className="site-cursor-fill" />
      <span className="site-cursor-arrow">→</span>
    </div>
  );
}
