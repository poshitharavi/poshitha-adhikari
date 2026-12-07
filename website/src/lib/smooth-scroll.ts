import type Lenis from "lenis";

/**
 * The page's one Lenis instance (created by components/smooth-scroll.tsx), so code that moves
 * the page itself, like the scroll story's auto play, can pause the inertia while it runs.
 * Every call is a no op when smooth scrolling is off (reduced motion, before hydration).
 */
let lenis: Lenis | null = null;

export const smoothScroll = {
  set(instance: Lenis | null) {
    lenis = instance;
  },
  /** Stops any glide in progress and ignores wheel input until `resume`. */
  pause() {
    lenis?.stop();
  },
  /** Picks up from wherever the page now is. */
  resume() {
    lenis?.start();
  },
};
