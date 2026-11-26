import type { StoryPart } from "@/data/story";

/** Total scroll distance of the story, in viewport heights. */
export function storyLength(parts: readonly StoryPart[]): number {
  return parts.reduce((sum, p) => sum + p.scroll, 0);
}

/**
 * Which frame to show after scrolling `distance` viewport heights into the story.
 * Each part spreads its frames evenly over its own scroll distance.
 */
export function frameAt(parts: readonly StoryPart[], distance: number): number {
  if (distance <= 0) return 0;
  let first = 0;
  let from = 0;
  for (const p of parts) {
    if (distance < from + p.scroll) {
      const inPart = Math.floor(((distance - from) / p.scroll) * p.frames);
      return first + Math.min(inPart, p.frames - 1);
    }
    from += p.scroll;
    first += p.frames;
  }
  return first - 1;
}

/** File name of frame `i` inside a frames folder (AVIF, 1600 px wide on landscape). */
export function frameUrl(dir: string, i: number): string {
  return `${dir}/${String(i).padStart(4, "0")}.avif`;
}

/** Resolves true if the browser can decode this AVIF frame (all current browsers can). */
export function canDecode(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img.naturalWidth > 0);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

/**
 * Load order that fills the story in coarse to fine passes (every 16th frame, then 8th, …),
 * so a fast scroller always has a nearby frame to show.
 */
export function loadOrder(count: number): number[] {
  const seen = new Set<number>();
  const order: number[] = [];
  for (const step of [16, 8, 4, 2, 1]) {
    for (let i = 0; i < count; i += step) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
  }
  if (!seen.has(count - 1)) order.push(count - 1);
  return order;
}

/** A point on the play timeline: at `t` ms the story is `distance` viewport heights in. */
export type Keyframe = { readonly t: number; readonly distance: number };

/**
 * Timeline for playing the story by itself: each part takes its own `ms`, then About slides
 * up over `landingMs` until it fills the screen (one more viewport height).
 */
export function timeline(parts: readonly StoryPart[], landingMs: number): Keyframe[] {
  const keys: Keyframe[] = [{ t: 0, distance: 0 }];
  let t = 0;
  let distance = 0;
  for (const p of parts) {
    t += p.ms;
    distance += p.scroll;
    keys.push({ t, distance });
  }
  keys.push({ t: t + landingMs, distance: distance + 1 });
  return keys;
}

const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

/** Distance at time `t` on the timeline. The final landing eases out; parts play linearly. */
export function distanceAt(keys: readonly Keyframe[], t: number): number {
  if (t <= 0) return 0;
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1];
    const b = keys[i];
    if (t <= b.t) {
      const x = (t - a.t) / (b.t - a.t);
      const k = i === keys.length - 1 ? easeOut(x) : x;
      return a.distance + (b.distance - a.distance) * k;
    }
  }
  return keys[keys.length - 1].distance;
}

/** Time on the timeline for a distance (inverse of distanceAt, linear within each step). */
export function timeAt(keys: readonly Keyframe[], distance: number): number {
  if (distance <= 0) return 0;
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1];
    const b = keys[i];
    if (distance <= b.distance) {
      return a.t + ((distance - a.distance) / (b.distance - a.distance)) * (b.t - a.t);
    }
  }
  return keys[keys.length - 1].t;
}
