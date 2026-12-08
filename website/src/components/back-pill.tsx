"use client";

import { useEffect, useState } from "react";
import { TransitionLink } from "./page-transition";

/** Scrolled less than this from the top, the pill always shows. */
const TOP = 80;
/** Ignore scroll moves smaller than this, so a trackpad's jitter does not flicker it. */
const SLACK = 6;

/**
 * The fixed back pill at the top left of the projects pages. It slides up out of the way while
 * you scroll down, so it never sits over the text, and comes back as soon as you scroll up or
 * reach the top. It stays while it has keyboard focus. Plays the page cover transition.
 */
export function BackPill({ href, label }: { href: string; label: string }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < TOP) setHidden(false);
      else if (y > last + SLACK) setHidden(true);
      else if (y < last - SLACK) setHidden(false);
      else return;
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-hidden={hidden || undefined}
      className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-4 transition-transform duration-500 ease-out-expo motion-reduce:transition-none lg:px-12 lg:py-6 data-[hidden]:not-focus-within:-translate-y-full"
    >
      <TransitionLink
        href={href}
        className="group caps pointer-events-auto inline-flex items-center gap-3 rounded-full border border-paper/70 bg-ink/60 px-4 py-3 text-paper backdrop-blur-md transition duration-300 ease-out-expo hover:border-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper active:scale-98"
      >
        <svg
          aria-hidden
          viewBox="0 0 32 32"
          className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1 motion-reduce:transition-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M27 16H5M13 8l-8 8 8 8" />
        </svg>
        {label}
      </TransitionLink>
    </header>
  );
}
