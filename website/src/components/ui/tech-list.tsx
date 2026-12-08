import type { Tech } from "@/lib/tech";
import { TechLogo } from "./tech-logo";

/** Fixed columns, so logos line up group under group (About). Static strings for Tailwind. */
const COLUMNS = {
  1: "grid grid-cols-1",
  2: "grid grid-cols-2",
  /** Two columns, four from 1536px. */
  4: "grid grid-cols-2 2xl:grid-cols-4",
} as const;

/**
 * Technologies, each a brand logo and a mono label (after the skills list on romancaseres.cloud).
 * A wrapping row by default; `columns` lines them up in a grid instead. `surface` picks readable
 * colours: logos keep their brand colour unless it would vanish there (lib/tech.ts). Logos are
 * decorative; the labels carry the names. `sequence` (the first item's place) makes the items
 * light up one after another inside an <InView> (globals.css, sequence).
 */
export function TechList({
  items,
  surface,
  size = "md",
  columns,
  sequence,
  className = "",
}: {
  items: readonly Tech[];
  surface: "dark" | "light";
  /** `sm` for cards (16px logos), `md` elsewhere (20px), `lg` for About (24px, larger labels). */
  size?: "sm" | "md" | "lg";
  columns?: keyof typeof COLUMNS;
  sequence?: number;
  className?: string;
}) {
  const color = surface === "dark" ? "text-paper/80" : "text-ink/70";
  const logo = { sm: "size-4", md: "size-5", lg: "size-6" }[size];
  const label = size === "lg" ? "tech-label-lg" : "tech-label";
  const layout = columns ? `${COLUMNS[columns]} gap-x-8 gap-y-4` : "flex flex-wrap gap-x-5 gap-y-3";

  return (
    <ul className={`${layout} ${className}`}>
      {items.map((name, i) => (
        <li
          key={name}
          data-seq={sequence === undefined ? undefined : ""}
          style={sequence === undefined ? undefined : ({ "--seq": sequence + i } as React.CSSProperties)}
          className={`inline-flex items-center ${size === "lg" ? "gap-3" : "gap-2"}`}
        >
          <TechLogo name={name} surface={surface} className={logo} />
          <span className={`${label} ${color}`}>{name}</span>
        </li>
      ))}
    </ul>
  );
}
