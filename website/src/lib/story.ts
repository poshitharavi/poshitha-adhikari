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

/** File name of frame `i` inside a frames folder. */
export function frameUrl(dir: string, i: number): string {
  return `${dir}/${String(i).padStart(4, "0")}.webp`;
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
