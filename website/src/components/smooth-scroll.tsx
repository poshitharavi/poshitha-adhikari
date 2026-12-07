"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { smoothScroll } from "@/lib/smooth-scroll";

/**
 * Smooth, weighted wheel scrolling for the whole page (Lenis, as on the reference portfolios).
 * Touch keeps the phone's own scrolling. In-page links glide to their section, and the browser
 * still moves focus there. Off under reduced motion. Renders nothing.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 });
    smoothScroll.set(lenis);
    return () => {
      smoothScroll.set(null);
      lenis.destroy();
    };
  }, []);
  return null;
}
