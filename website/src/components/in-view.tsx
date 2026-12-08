"use client";

import { useEffect, useRef } from "react";

/**
 * Marks its element with `data-in` the first time it scrolls into view, once.
 * Pair with `data-rise` on children (globals.css): they rise 32px and fade in.
 * With `afterCover`, it also waits until the page cover (PageTransition) is gone, so
 * an entrance meant for arriving at the page is not spent behind the cover.
 */
export function InView({
  as: Tag = "div",
  className,
  afterCover = false,
  children,
}: {
  as?: "div" | "section";
  className?: string;
  afterCover?: boolean;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cover = afterCover ? document.querySelector<HTMLElement>(".page-cover") : null;
    const covered = () => !!cover && cover.dataset.phase !== "idle";
    let seen = false;
    const start = () => {
      if (!seen || covered()) return;
      el.dataset.in = "";
      io.disconnect();
      mo.disconnect();
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          seen = true;
          start();
        }
      },
      { threshold: 0.25 },
    );
    const mo = new MutationObserver(start);
    io.observe(el);
    if (cover) mo.observe(cover, { attributes: true, attributeFilter: ["data-phase"] });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [afterCover]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
