"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { smoothScroll } from "@/lib/smooth-scroll";

const EVENT = "page-cover";
type Phase = "idle" | "covering" | "covered" | "revealing";
const COVER_MS = 650; // the panel's rise (globals.css)
const REVEAL_MS = 750; // its exit

/**
 * Page change with a cover, after the reference the owner sent (2026-12-08): a near black panel
 * wipes up from the bottom while the old page dims, holds, then carries on up and off to show
 * the new page. Mounted once in the root layout; `TransitionLink` starts it. Reduced motion:
 * plain navigation.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const target = useRef<string | null>(null);
  const from = useRef(pathname);

  useEffect(() => {
    const onCover = (e: Event) => {
      const href = (e as CustomEvent<string>).detail;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        router.push(href);
        return;
      }
      target.current = href;
      from.current = pathname;
      router.prefetch(href);
      setPhase("covering");
    };
    window.addEventListener(EVENT, onCover);
    return () => window.removeEventListener(EVENT, onCover);
  }, [router, pathname]);

  // The new page is in: reveal it.
  useEffect(() => {
    if (phase !== "covered") return;
    // Start the new page at its top, or at the section its link names (/#projects), then reveal it
    // after two frames, so it has painted under the panel.
    const reveal = () =>
      requestAnimationFrame(() => {
        const id = target.current?.split("#")[1];
        const el = id ? document.getElementById(id) : null;
        smoothScroll.jump(el ? el.getBoundingClientRect().top + window.scrollY : 0);
        requestAnimationFrame(() => setPhase("revealing"));
      });
    if (pathname !== from.current) {
      reveal();
      return;
    }
    const fallback = setTimeout(reveal, 3000); // same page or a slow load: never leave it covered
    return () => clearTimeout(fallback);
  }, [phase, pathname]);

  // Timed in step with the CSS (globals.css, "Page cover"), not on transitionend: if the styles
  // are missing or an animation is skipped, the page still changes and the cover still lifts.
  useEffect(() => {
    if (phase === "covering") {
      const t = setTimeout(() => {
        setPhase("covered");
        if (target.current) router.push(target.current, { scroll: false });
      }, COVER_MS);
      return () => clearTimeout(t);
    }
    if (phase === "revealing") {
      const t = setTimeout(() => {
        target.current = null;
        setPhase("idle");
      }, REVEAL_MS);
      return () => clearTimeout(t);
    }
  }, [phase, router]);

  return (
    <div aria-hidden data-phase={phase} className="page-cover">
      <div className="page-cover-dim" />
      <div className="page-cover-panel" />
    </div>
  );
}

/** A link that changes page behind the cover. Modified clicks (new tab and so on) work as usual. */
export function TransitionLink({ href, onClick, ...props }: React.ComponentProps<typeof Link> & { href: string }) {
  return (
    <Link
      href={href}
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(EVENT, { detail: href }));
      }}
    />
  );
}
