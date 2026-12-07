// The scroll story between the hero and About: frames scrubbed by scroll, then a typing loop.
// Media lives in public/story (made from design-references/scroll-video, see docs/sections.md).

export type StoryPart = {
  readonly name: string;
  /** Frames in this part of the edit (24 fps). */
  readonly frames: number;
  /** Scroll distance for this part, in viewport heights (the page room it takes). */
  readonly scroll: number;
  /** How long this part plays when the story runs by itself, in milliseconds. */
  readonly ms: number;
};

export const story = {
  frameCount: 215,
  frames: { landscape: "/story/desktop", portrait: "/story/mobile" },
  loop: { landscape: "/story/loop-desktop.mp4", portrait: "/story/loop-mobile.mp4" },
  parts: [
    { name: "Opening the laptop", frames: 144, scroll: 1.5, ms: 1200 },
    { name: "Café, Colombo", frames: 12, scroll: 0.15, ms: 180 },
    { name: "Tea hills", frames: 12, scroll: 0.15, ms: 180 },
    { name: "Night city", frames: 12, scroll: 0.15, ms: 180 },
    { name: "Beach, south coast", frames: 12, scroll: 0.15, ms: 180 },
    { name: "Back at the wall", frames: 23, scroll: 0.4, ms: 250 },
  ] satisfies readonly StoryPart[],
  /** After the last frame, About slides up over the typing loop for this long. */
  landingMs: 450,
  /** Playback speed over the timings above, both ways (owner liked the rewind pace, so forward matches it). */
  speed: 2.2,
} as const;
