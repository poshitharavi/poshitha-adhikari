// The scroll story between the hero and About: frames scrubbed by scroll, then a typing loop.
// Media lives in public/story (made from design-references/scroll-video, see docs/sections.md).

export type StoryPart = {
  readonly name: string;
  /** Frames in this part of the edit (24 fps). */
  readonly frames: number;
  /** Scroll distance for this part, in viewport heights. ~0.15 is one mouse wheel tick. */
  readonly scroll: number;
};

export const story = {
  frameCount: 215,
  frames: { landscape: "/story/desktop", portrait: "/story/mobile" },
  loop: { landscape: "/story/loop-desktop.mp4", portrait: "/story/loop-mobile.mp4" },
  parts: [
    { name: "Opening the laptop", frames: 144, scroll: 1.5 },
    { name: "Café, Colombo", frames: 12, scroll: 0.15 },
    { name: "Tea hills", frames: 12, scroll: 0.15 },
    { name: "Night city", frames: 12, scroll: 0.15 },
    { name: "Beach, south coast", frames: 12, scroll: 0.15 },
    { name: "Back at the wall", frames: 23, scroll: 0.4 },
  ] satisfies readonly StoryPart[],
} as const;
