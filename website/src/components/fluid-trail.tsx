"use client";

import { useEffect, useRef } from "react";
import { createFluid } from "@/lib/fluid";

/** The loop stops this long after the pointer last moved: by then the trail has faded. */
const IDLE_MS = 3000;
/** A stroke is splatted every this many pixels along its path, at most this many times a frame. */
const STEP_PX = 8;
const FRAME_SPLATS = 28;

/**
 * Liquid trail behind the Projects grid, after lusion.co/projects: moving the mouse stirs clear
 * liquid glass that flows and fades in about a second and a half (simulation in lib/fluid.ts).
 * Every pointer sample is splatted along the path in the next frame, so fast strokes stay one
 * ribbon, and the liquid advances in fixed steps so slow frames don't slow it down. Place it first inside a `relative` section and give the content
 * after it `relative`, so cards and text sit on top. The canvas is one screen tall and sticks
 * to the top of the screen while the section scrolls past.
 *
 * Only for a mouse or pen, without reduced motion and with WebGL2; it runs only while the
 * section is on screen and the pointer has moved in the last few seconds. Otherwise nothing
 * is drawn and the section keeps its plain background. Decorative.
 */
export function FluidTrail() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const area = el?.parentElement;
    if (!el || !area) return;
    const allowed =
      window.matchMedia("(prefers-reduced-motion: no-preference)").matches &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!allowed) return;
    const fluid = createFluid(el);
    if (!fluid) return;

    let raf = 0;
    let last = 0;
    let lastMove = -Infinity;
    let inView = false;
    let prev: { x: number; y: number } | null = null;
    let lost = false;

    // Pointer samples since the last frame, splatted along the path in the frame (not in the event),
    // so a fast stroke is one continuous ribbon rather than a row of dots.
    let queue: { x: number; y: number }[] = [];
    const flush = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      // Each splat redraws the whole liquid, so a frame gets a budget: on a very fast stroke the
      // splats spread out a little instead of slowing the page.
      let path = 0;
      let from = prev;
      for (const p of queue) {
        if (from) path += Math.hypot((p.x - from.x) * w, (p.y - from.y) * h);
        from = p;
      }
      const spacing = Math.max(STEP_PX, path / FRAME_SPLATS);
      for (const p of queue) {
        if (prev) {
          const dist = Math.hypot((p.x - prev.x) * w, (p.y - prev.y) * h);
          const steps = Math.max(Math.ceil(dist / spacing), 1);
          for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            const x = prev.x + (p.x - prev.x) * t;
            const y = prev.y + (p.y - prev.y) * t;
            fluid.splat(x, y, (p.x - prev.x) / steps, (p.y - prev.y) / steps);
          }
        }
        prev = p;
      }
      queue = [];
    };

    const frame = (now: number) => {
      raf = 0;
      if (lost) return;
      flush();
      // Fixed sub steps: a slow frame advances the liquid the same distance, not slower.
      let dt = Math.min(Math.max((now - last) / 1000, 0), 1 / 20); // a frame time may precede `last`
      last = now;
      while (dt > 0) {
        const h = Math.min(dt, 1 / 60);
        fluid.step(h);
        dt -= h;
      }
      fluid.render();
      if (inView && now - lastMove < IDLE_MS) raf = requestAnimationFrame(frame);
      else fluid.clear();
    };
    const wake = () => {
      if (raf || lost) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (!inView || e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      // Every sample the browser saw since the last event (often several per frame).
      const samples = e.getCoalescedEvents?.() ?? [];
      for (const s of samples.length ? samples : [e]) {
        const x = (s.clientX - r.left) / r.width;
        const y = 1 - (s.clientY - r.top) / r.height;
        if (x < 0 || x > 1 || y < 0 || y > 1) {
          queue = [];
          prev = null;
          continue;
        }
        queue.push({ x, y });
      }
      lastMove = performance.now();
      wake();
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) {
        prev = null;
        queue = [];
      }
    });
    io.observe(area);
    const ro = new ResizeObserver(() => {
      if (!lost) fluid.resize();
    });
    ro.observe(el);
    // If the browser drops the context (a GPU reset, too many contexts), the canvas would show
    // as a white box over the section: hide it and keep the plain background.
    const onLost = () => {
      lost = true;
      cancelAnimationFrame(raf);
      raf = 0;
      el.style.visibility = "hidden";
    };
    el.addEventListener("webglcontextlost", onLost);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("webglcontextlost", onLost);
      if (!lost) fluid.dispose();
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-clip rounded-t-3xl">
      <canvas ref={canvas} className="sticky top-0 block h-svh w-full" />
    </div>
  );
}
