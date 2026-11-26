"use client";

import { useEffect, useRef } from "react";
import { story } from "@/data/story";
import { frameAt, frameUrl, loadOrder, storyLength } from "@/lib/story";

type Orientation = "landscape" | "portrait";

const LENGTH = storyLength(story.parts); // viewport heights of scrubbing
const HERO_FADE = 0.15; // the hero text is gone after this much scroll

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Scroll story: the hero photo pins, scrolling scrubs the frames (opening the laptop, then a
 * new place per wheel tick), and it ends on a typing loop that stays as About's background.
 *
 * - `start`: the hero background still (first frame, art directed by orientation).
 * - `children`: the hero text; it fades out as the story begins.
 * - `after`: content that scrolls over the pinned typing loop (About).
 *
 * One passive scroll listener, throttled with requestAnimationFrame. Reduced motion: no scrub,
 * the hero fades and the final frame appears.
 */
export function Story({
  start,
  children,
  after,
}: {
  start: React.ReactNode;
  children: React.ReactNode;
  after: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const hero = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rootEl = root.current;
    const stageEl = stage.current;
    const canvasEl = canvas.current;
    const videoEl = video.current;
    const heroEl = hero.current;
    if (!rootEl || !stageEl || !canvasEl || !videoEl || !heroEl) return;
    const ctx = canvasEl.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const landscapeQuery = window.matchMedia("(orientation: landscape)");
    const sets: Record<Orientation, (HTMLImageElement | null)[]> = {
      landscape: Array(story.frameCount).fill(null),
      portrait: Array(story.frameCount).fill(null),
    };
    const loading: Record<Orientation, boolean> = { landscape: false, portrait: false };
    let orientation: Orientation = landscapeQuery.matches ? "landscape" : "portrait";
    let drawn = -1;
    let raf = 0;

    const load = (o: Orientation) => {
      if (loading[o] || reduce) return;
      loading[o] = true;
      for (const i of loadOrder(story.frameCount)) {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          sets[o][i] = img;
          if (o === orientation) schedule(); // a nearer frame may have arrived
        };
        img.src = frameUrl(story.frames[o], i);
      }
    };

    const setLoop = () => {
      videoEl.poster = frameUrl(story.frames[orientation], story.frameCount - 1);
      videoEl.src = story.loop[orientation];
    };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasEl.width = Math.round(stageEl.clientWidth * dpr);
      canvasEl.height = Math.round(stageEl.clientHeight * dpr);
      drawn = -1;
    };

    /** Draws frame `i`, or the nearest frame already loaded. */
    const draw = (i: number) => {
      const frames = sets[orientation];
      let img: HTMLImageElement | null = null;
      for (let d = 0; d < story.frameCount && !img; d++) {
        img = frames[i - d] ?? frames[i + d] ?? null;
      }
      if (!img) return false;
      const key = frames.indexOf(img);
      if (key === drawn) return true;
      // Cover, centred: the same crop as the start photo's object-cover.
      const scale = Math.max(canvasEl.width / img.naturalWidth, canvasEl.height / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.drawImage(img, (canvasEl.width - w) / 2, (canvasEl.height - h) / 2, w, h);
      drawn = key;
      return true;
    };

    const update = () => {
      raf = 0;
      const vh = stageEl.clientHeight || window.innerHeight;
      const distance = -rootEl.getBoundingClientRect().top / vh; // viewport heights scrolled

      const fade = clamp(distance / HERO_FADE);
      heroEl.style.opacity = String(1 - fade);
      heroEl.style.transform = reduce ? "" : `translateY(${-24 * fade}px)`;
      heroEl.style.pointerEvents = fade > 0.5 ? "none" : "";

      const done = distance >= LENGTH;
      if (reduce) {
        videoEl.style.opacity = String(clamp((distance - 0.2) / 0.6));
        return;
      }

      if (distance > 0 && !done) {
        canvasEl.style.opacity = draw(frameAt(story.parts, distance)) ? "1" : "0";
      } else if (distance <= 0) {
        canvasEl.style.opacity = "0";
      }

      if (done) {
        draw(story.frameCount - 1);
        if (videoEl.paused) videoEl.play().catch(() => {});
        videoEl.style.opacity = "1";
      } else if (!videoEl.paused || videoEl.style.opacity !== "0") {
        videoEl.pause();
        videoEl.style.opacity = "0";
      }
    };

    function schedule() {
      if (!raf) raf = requestAnimationFrame(update);
    }

    const onOrientation = () => {
      orientation = landscapeQuery.matches ? "landscape" : "portrait";
      load(orientation);
      setLoop();
      size();
      schedule();
    };

    size();
    setLoop();
    // Start downloading frames once the page itself has loaded, so the hero comes first.
    const begin = () => load(orientation);
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onOrientation);
    landscapeQuery.addEventListener("change", onOrientation);
    schedule();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", begin);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onOrientation);
      landscapeQuery.removeEventListener("change", onOrientation);
    };
  }, []);

  return (
    <div ref={root} className="relative">
      <div ref={stage} className="sticky top-0 h-svh overflow-hidden bg-sand">
        {start}
        <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full opacity-0" />
        <video
          ref={video}
          aria-hidden
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 size-full object-cover opacity-0"
        />
        <div ref={hero} className="relative z-10 h-full">
          {children}
        </div>
      </div>
      {/* Scroll room for the scrub; the stage stays pinned while this passes. */}
      <div aria-hidden style={{ height: `${LENGTH * 100}svh` }} />
      {after}
    </div>
  );
}
