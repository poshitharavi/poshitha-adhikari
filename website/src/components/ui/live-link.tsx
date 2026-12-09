import Image from "next/image";
import type { Shot } from "@/data/work";

/**
 * A link to a live product that invites a click: a pulsing "Live" dot, the site's address in
 * mono, and an arrow that lifts on hover. With a mouse, hovering also opens a small preview of
 * the site (a screen from the project) under or over the pill; touch screens get the pill alone.
 * Opens in a new tab.
 */
export function LiveLink({
  href,
  label,
  preview,
  previewSide = "below",
}: {
  href: string;
  label: string;
  preview?: Shot;
  /** Where the hover preview opens: under the pill, or over it (when the pill is low on the screen). */
  previewSide?: "below" | "above";
}) {
  const host = new URL(href).host.replace(/^www\./, "");
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${label}: ${host} (opens in a new tab)`}
      className="group/live relative inline-flex items-center gap-3 rounded-full border border-paper/30 bg-paper/5 py-2 pr-2 pl-4 text-paper backdrop-blur-sm transition-colors duration-300 ease-out-expo hover:border-paper hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
    >
      <span aria-hidden className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
      </span>
      <span aria-hidden className="eyebrow">Live</span>
      <span aria-hidden className="tech-label opacity-80">{host}</span>
      <span
        aria-hidden
        className="flex size-8 items-center justify-center rounded-full bg-paper text-ink transition-colors duration-300 group-hover/live:bg-ink group-hover/live:text-paper"
      >
        <svg
          viewBox="0 0 16 16"
          className="size-3.5 transition-transform duration-500 ease-out-expo group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5 motion-reduce:transition-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 11 11 5M6 5h5v5" />
        </svg>
      </span>
      {preview ? (
        <span
          aria-hidden
          className={`pointer-events-none absolute left-0 z-20 hidden w-80 scale-95 ${previewSide === "above" ? "bottom-full mb-3 origin-bottom-left translate-y-2" : "top-full mt-3 origin-top-left translate-y-2"} overflow-hidden rounded-xl border border-paper/15 bg-ink-raised opacity-0 shadow-2xl transition-[opacity,translate,scale] duration-300 ease-out-expo group-hover/live:translate-y-0 group-hover/live:scale-100 group-hover/live:opacity-100 motion-reduce:transition-none [@media(hover:hover)]:block`}
        >
          <Image src={preview.src} alt="" width={preview.width} height={preview.height} sizes="20rem" className="block h-auto w-full" />
          <span className="tech-label block px-3 py-2 text-paper/70">{host}</span>
        </span>
      ) : null}
    </a>
  );
}
