"use client";

import { useEffect, useRef, useState } from "react";
import type { Hobby } from "@/data/beyond";

/** Line icons for the hobbies, drawn for the site (24 by 24, stroked with the text colour). */
const paths: Record<Hobby["icon"], React.ReactNode> = {
  football: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8.5l3.3 2.4-1.3 3.9h-4l-1.3-3.9z" />
      <path d="M12 8.5V3.2M15.3 10.9l5-1.6M14 14.8l3 4.3M10 14.8l-3 4.3M8.7 10.9l-5-1.6" />
    </>
  ),
  badminton: (
    <>
      <path d="M9 16.5h6a3 3 0 0 1-6 0z" />
      <path d="M9 16.5 6 3.5h12l-3 13M10.3 3.5l.9 13M13.7 3.5l-.9 13M7.2 8.5h9.6" />
    </>
  ),
  gym: (
    <>
      <path d="M6 12h12" />
      <rect x="3.5" y="8" width="3" height="8" rx="1" />
      <rect x="17.5" y="8" width="3" height="8" rx="1" />
      <path d="M2 10.5v3M22 10.5v3" />
    </>
  ),
  hiking: (
    <>
      <path d="M2.5 19.5 9 8.5l4.2 6.5 2.8-4 5.5 8.5z" />
      <circle cx="17.5" cy="5.5" r="2" />
    </>
  ),
  bike: (
    <>
      <circle cx="5.5" cy="16" r="3.5" />
      <circle cx="18.5" cy="16" r="3.5" />
      <path d="M5.5 16 10 9.5h5l3.5 6.5M10 9.5 9 7H7M15 9.5l2-3h2.5M10 9.5l2.5 4h-7" />
    </>
  ),
  dog: (
    <>
      <path d="M8 15.5c0-2.2 1.8-3.5 4-3.5s4 1.3 4 3.5c0 1.9-1.6 3-4 3s-4-1.1-4-3z" />
      <ellipse cx="6" cy="10.5" rx="1.6" ry="2.1" />
      <ellipse cx="9.7" cy="6.8" rx="1.6" ry="2.2" />
      <ellipse cx="14.3" cy="6.8" rx="1.6" ry="2.2" />
      <ellipse cx="18" cy="10.5" rx="1.6" ry="2.1" />
    </>
  ),
  gaming: (
    <>
      <path d="M7 8h10a4 4 0 0 1 3.9 3.2l.8 4.3a2.2 2.2 0 0 1-3.9 1.7L16 15H8l-1.8 2.2a2.2 2.2 0 0 1-3.9-1.7l.8-4.3A4 4 0 0 1 7 8z" />
      <path d="M7.5 10.5v3M6 12h3" />
      <circle cx="15.8" cy="11.2" r=".6" />
      <circle cx="17.6" cy="13" r=".6" />
    </>
  ),
  multiverse: <path d="M12 12a1 1 0 0 1 2 0 3 3 0 0 1-6 0 5 5 0 0 1 10 0 7 7 0 0 1-14 0 9 9 0 0 1 18 0" />,
};

export function AfkIcon({ icon, className }: { icon: Hobby["icon"]; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {paths[icon]}
    </svg>
  );
}

/**
 * The hobby icons flicking one after another above the heading, after the icon above
 * landonorris.com's "Personal projects" heading (owner's screen recording): a quick swap every
 * few hundred milliseconds, only while on screen. Reduced motion: the first icon stays.
 */
export function AfkIcons({ icons, className }: { icons: readonly Hobby["icon"][]; className?: string }) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e.isIntersecting) timer = window.setInterval(() => setI((n) => (n + 1) % icons.length), 380);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [icons.length]);

  return (
    <span ref={ref} aria-hidden className={`relative inline-block ${className ?? ""}`}>
      {icons.map((icon, k) => (
        <AfkIcon key={icon} icon={icon} className={`absolute inset-0 size-full ${k === i ? "opacity-100" : "opacity-0"}`} />
      ))}
    </span>
  );
}
