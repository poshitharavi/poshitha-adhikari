"use client";

import { useEffect, useRef } from "react";
import { createFluid } from "@/lib/fluid";

/** The loop stops this long after the pointer last moved: by then the trail has faded. */
const IDLE_MS = 3000;

/**
 * Smoke trail behind the Work grid, after lusion.co/projects: moving the mouse stirs a warm
 * cream smoke with copper and sand fringes that swirls and fades in about a second
 * (simulation in lib/fluid.ts). Place it first inside a `relative` section and give the content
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

    const frame = (now: number) => {
      raf = 0;
      if (lost) return;
      fluid.step(Math.min(Math.max((now - last) / 1000, 0), 1 / 60)); // a frame time may precede `last`
      last = now;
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
      const x = (e.clientX - r.left) / r.width;
      const y = 1 - (e.clientY - r.top) / r.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) {
        prev = null;
        return;
      }
      if (prev) fluid.splat(x, y, x - prev.x, y - prev.y);
      prev = { x, y };
      lastMove = performance.now();
      wake();
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) prev = null;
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
