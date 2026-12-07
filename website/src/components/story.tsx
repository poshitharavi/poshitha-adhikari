"use client";

import { useEffect, useRef } from "react";
import { story } from "@/data/story";
import { smoothScroll } from "@/lib/smooth-scroll";
import {
  canDecode,
  distanceAt,
  frameAt,
  frameUrl,
  loadOrder,
  storyLength,
  timeAt,
  timeline,
} from "@/lib/story";

type Orientation = "landscape" | "portrait";

const LENGTH = storyLength(story.parts); // viewport heights of scrubbing
const HERO_FADE = 0.15; // the hero text is gone after this much scroll
const KEYS = timeline(story.parts, story.landingMs); // the story playing by itself
const END = LENGTH + 1; // About fills the screen
const SCROLL_KEYS = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End"]);

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Scroll story: the hero photo pins and the first scroll plays the story by itself (opening the
 * laptop, then the places flash past) and lands on About over a pinned typing loop. Scrolling up
 * from the top of About plays it backwards to the hero. While it plays, extra scrolling is
 * ignored so it stays smooth; in-page links (the nav) skip the auto play.
 *
 * - `start`: the hero background still (first frame, art directed by orientation).
 * - `children`: the hero text; it fades out as the story begins.
 * - `after`: content that scrolls over the pinned typing loop (About).
 *
 * The page position still drives the frame, so it also works if the auto play is skipped.
 * Reduced motion: no auto play and no scrub; the hero fades and the final frame appears.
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
    let last = 0; // distance at the previous update, to know the scroll direction
    let quietUntil = 0; // auto play stays off until this time (in-page link jumps)
    let play: { from: number; to: number; start: number; dir: 1 | -1; top: number } | null = null;

    let avif: boolean | null = null; // frames are AVIF; without it the story shows the start photo, then the loop

    const load = async (o: Orientation) => {
      if (loading[o] || reduce) return;
      loading[o] = true;
      avif ??= await canDecode(frameUrl(story.frames[o], 0));
      if (!avif) return;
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
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, (canvasEl.width - w) / 2, (canvasEl.height - h) / 2, w, h);
      drawn = key;
      return true;
    };

    /** Plays the timeline from `distance` towards About (dir 1) or back to the hero (dir -1). */
    const startPlay = (distance: number, dir: 1 | -1) => {
      smoothScroll.pause(); // the story moves the page itself; no glide may fight it
      play = {
        from: timeAt(KEYS, distance),
        to: dir === 1 ? KEYS[KEYS.length - 1].t : 0,
        start: performance.now(),
        dir,
        top: rootEl.getBoundingClientRect().top + window.scrollY,
      };
      requestAnimationFrame(step);
    };

    const step = (now: number) => {
      if (!play) return;
      const elapsed = (now - play.start) * story.speed;
      const t = play.dir === 1 ? Math.min(play.from + elapsed, play.to) : Math.max(play.from - elapsed, 0);
      const vh = stageEl.clientHeight || window.innerHeight;
      const distance = distanceAt(KEYS, t);
      window.scrollTo({ top: play.top + distance * vh, behavior: "instant" });
      last = distance;
      if (t === play.to) {
        play = null;
        smoothScroll.resume();
      } else requestAnimationFrame(step);
    };

    const update = () => {
      raf = 0;
      const vh = stageEl.clientHeight || window.innerHeight;
      const distance = -rootEl.getBoundingClientRect().top / vh; // viewport heights scrolled

      // The first move inside the story starts the auto play in that direction.
      if (!reduce && !play) {
        const now = performance.now();
        if (now < quietUntil) {
          quietUntil = Math.max(quietUntil, now + 200); // until the link's smooth scroll settles
        } else {
          const moved = distance - last;
          if (moved > 0 && distance > 0.005 && distance < END - 0.02) startPlay(distance, 1);
          else if (moved < 0 && distance > 0.005 && distance < END - 0.15) startPlay(distance, -1);
        }
      }
      if (!play) last = distance;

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

    // While the story plays, swallow wheel, touch and key scrolling so nothing fights it.
    const block = (e: Event) => {
      if (play) e.preventDefault();
    };
    const blockKeys = (e: KeyboardEvent) => {
      if (play && SCROLL_KEYS.has(e.key)) e.preventDefault();
    };
    // In-page links (the nav) go straight to their section instead of auto playing.
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('a[href^="#"]')) quietUntil = performance.now() + 1500;
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    window.addEventListener("keydown", blockKeys);
    document.addEventListener("click", onClick);
    window.addEventListener("resize", onOrientation);
    landscapeQuery.addEventListener("change", onOrientation);
    schedule();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", begin);
      play = null;
      smoothScroll.resume();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
      window.removeEventListener("keydown", blockKeys);
      document.removeEventListener("click", onClick);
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
        {/* Fine film grain over the pictures: hides softness and banding, adds a cinematic finish. */}
        <div aria-hidden className="story-grain pointer-events-none absolute inset-0" />
        {/* Darkens the pinned loop while Work rises over it (the cover, globals.css). */}
        <div aria-hidden className="story-shade pointer-events-none absolute inset-0 bg-ink opacity-0" />
        <div ref={hero} className="relative z-10 h-full">
          {children}
        </div>
      </div>
      {/* Scroll room for the scrub; the stage stays pinned while this passes. */}
      <div aria-hidden style={{ height: `${LENGTH * 100}svh` }} />
      {after}
      {/* Cover room: the stage stays pinned one more screen while Work rises over `after`
          (Work starts 100svh early, see sections/work.tsx). */}
      <div aria-hidden className="h-svh" />
    </div>
  );
}
