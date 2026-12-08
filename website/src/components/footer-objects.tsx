"use client";

import { useEffect, useRef } from "react";

/**
 * The footer's floating objects: a WebGL canvas over the wordmark band where matte clay objects
 * (a controller, laptop, phone, headphones, shuriken, headband, helmet, bat, toy blaster) drift
 * through the name, in front of it and behind it, and ease away from the pointer
 * (lib/footer-scene.ts). three.js loads only when the footer comes near the screen; the scene
 * runs only while it is on screen. Under reduced motion, or without WebGL, nothing loads and the
 * plain wordmark stays.
 */
export function FooterObjects({ lines }: { lines: { phone: string[]; wide: string[] } }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = box.querySelector("canvas")!;
    const host = box.parentElement!;
    let scene: { dispose: () => void; setActive: (on: boolean) => void } | null = null;
    let cancelled = false;
    let starting = false;
    let visible = false;

    const start = async () => {
      const [{ createFooterScene }] = await Promise.all([import("@/lib/footer-scene"), document.fonts.ready]);
      if (cancelled) return;
      const wordmark = [...host.querySelectorAll<SVGElement>("[data-wordmark]")].find((el) => el.getBoundingClientRect().width > 0);
      if (!wordmark) return;
      const phone = wordmark.dataset.wordmark === "phone";
      // Set first: it settles the wordmark in place (no rise offset) before the scene measures it.
      host.dataset.objects = "";
      try {
        scene = createFooterScene(canvas, wordmark as unknown as HTMLElement, phone ? lines.phone : lines.wide);
      } catch {
        delete host.dataset.objects; // no WebGL: keep the plain wordmark
        return;
      }
      scene.setActive(visible);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !starting) {
          starting = true;
          void start();
        }
        scene?.setActive(visible);
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(box);
    return () => {
      cancelled = true;
      io.disconnect();
      scene?.dispose();
      delete host.dataset.objects;
    };
  }, [lines]);

  return (
    <div ref={ref} aria-hidden className="footer-objects pointer-events-none absolute inset-x-0 bottom-0">
      <canvas className="block h-full w-full" />
    </div>
  );
}
