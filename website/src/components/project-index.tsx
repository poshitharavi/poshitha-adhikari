"use client";

import Image from "next/image";
import { TransitionLink } from "./page-transition";
import { useDeferredValue, useMemo, useState } from "react";
import type { ProjectEntry, ProjectKind, TileImage } from "@/data/projects";
import { TechList } from "./ui/tech-list";

type Sort = "newest" | "oldest" | "name";
const SORTS: { value: Sort; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "name", label: "A to Z" },
];
const KINDS: { value: ProjectKind | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "Company", label: "Company work" },
  { value: "Side project", label: "Side projects" },
];

const NOW = 9999; // "now" sorts as the latest year
const years = (p: ProjectEntry) => (p.from === p.to ? `${p.from}` : `${p.from} to ${p.to ?? "now"}`);
const haystack = (p: ProjectEntry) =>
  [p.name, p.org, p.category, p.summary ?? "", p.team ?? "", p.internship ? "internship" : "", ...(p.chips ?? []), p.sprints ? "agile sprints scrum" : "", ...p.stack]
    .join(" ")
    .toLowerCase();

/**
 * All projects as tiles (the /projects page), like the home page's cards: search by name,
 * company, kind of product or technology; filter company work or side projects; sort by year or
 * name. Each tile shows who it was built with ("Team", "Agile sprints") and the stack as logos.
 * Tiles with a page link to it.
 */
export function ProjectIndex({
  entries,
  images,
}: {
  entries: readonly ProjectEntry[];
  images: Record<string, TileImage>;
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("newest");
  const [kind, setKind] = useState<ProjectKind | "all">("all");
  const search = useDeferredValue(query.trim().toLowerCase());

  const shown = useMemo(() => {
    const words = search.split(/\s+/).filter(Boolean);
    const list = entries.filter(
      (p) => (kind === "all" || p.kind === kind) && words.every((w) => haystack(p).includes(w)),
    );
    const end = (p: ProjectEntry) => p.to ?? NOW;
    // Same years: the order in the data (newest first), reversed for oldest first.
    const order = (p: ProjectEntry) => entries.indexOf(p);
    return [...list].sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      const byYear = end(b) - end(a) || b.from - a.from || order(a) - order(b);
      return sort === "newest" ? byYear : -byYear;
    });
  }, [entries, search, sort, kind]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-dashed border-paper/20 pb-8 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative block w-full lg:max-w-sm">
          <span className="sr-only">Search projects</span>
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-paper/60"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, company or tech"
            className="body h-12 w-full rounded-full border border-paper/30 bg-ink-raised/60 pr-4 pl-11 text-paper placeholder:text-paper/50 focus-visible:border-paper focus-visible:outline-none"
          />
        </label>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Toggle label="Show" options={KINDS} value={kind} onChange={setKind} />
          <Toggle label="Sort" options={SORTS} value={sort} onChange={setSort} />
        </div>
      </div>

      <p aria-live="polite" className="eyebrow pt-6 text-paper/60">
        {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>

      {shown.length === 0 ? (
        <div className="flex flex-col items-start gap-4 py-16">
          <p className="body-lg text-paper/70">Nothing matches “{query}”.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setKind("all");
            }}
            className="caps rounded-full border border-paper/70 px-4 py-3 text-paper transition duration-300 ease-out-expo hover:border-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper active:scale-98"
          >
            Clear search
          </button>
        </div>
      ) : (
        <ul className="grid gap-x-8 gap-y-16 pt-8 md:grid-cols-2 lg:gap-y-20">
          {shown.map((p) => (
            <li key={p.id}>
              <Tile project={p} image={images[p.id]} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Tile({ project: p, image }: { project: ProjectEntry; image: TileImage }) {
  const body = (
    <>
      <div className="card-glow relative aspect-[16/10] overflow-hidden rounded-xl border border-paper/10 bg-ink-raised">
        <Image
          src={image.src}
          alt={image.placeholder ? "" : `${p.name}, a screen from the project`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className={`object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105 motion-reduce:transition-none`}
        />
        <p className="tech-label absolute top-4 left-4 rounded-full bg-ink/70 px-3 py-1 text-paper backdrop-blur-md">{years(p)}</p>
      </div>
      <div className="flex flex-col gap-4 pt-6">
        {!p.hideOrg && (
          <p className="eyebrow text-paper/60">
            {p.org} · {p.category}
          </p>
        )}
        <h2 className="display-4 text-paper">{p.name}</h2>
        {p.summary && <p className="body text-pretty text-paper/70">{p.summary}</p>}
        {(p.team || p.internship || p.sprints || (p.chips?.length ?? 0) > 0) && (
          <ul className="flex flex-wrap gap-2" aria-label="How it was built">
            {p.chips?.map((chip) => (
              <Badge key={chip} strong>
                {chip}
              </Badge>
            ))}
            {p.internship && <Badge strong>Internship</Badge>}
            {p.team && <Badge strong={p.team !== "Solo"}>{p.team}</Badge>}
            {p.sprints && <Badge strong>Agile sprints</Badge>}
          </ul>
        )}
        <TechList items={p.stack} surface="dark" size="sm" />
      </div>
    </>
  );

  // The live link is a sibling laid over the picture's top right corner (a link cannot hold
  // another link). With a mouse it shows when the tile is hovered or the link is focused; on
  // touch screens it is always shown.
  const live = p.live ? (
    <a
      href={p.live.href}
      target="_blank"
      rel="noreferrer"
      className="label absolute top-4 right-4 z-10 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-ink shadow-lg transition-[opacity,translate] duration-300 ease-out-expo hover:bg-white focus-visible:translate-y-0 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper group-hover/tile:translate-y-0 group-hover/tile:opacity-100 motion-reduce:transition-none [@media(hover:hover)]:-translate-y-1 [@media(hover:hover)]:opacity-0"
    >
      {p.live.label}
      <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 11 11 5M6 5h5v5" />
      </svg>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  ) : null;
  if (!p.href)
    return (
      <div className="group/tile relative">
        {body}
        {live}
      </div>
    );
  return (
    <div className="group/tile relative">
      <TransitionLink
        data-cursor="view"
        href={p.href}
        className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-paper"
      >
        {body}
      </TransitionLink>
      {live}
    </div>
  );
}

function Badge({ strong, children }: { strong?: boolean; children: string }) {
  return (
    <li
      className={`tech-label rounded-full border px-3 py-1 ${strong ? "border-accent bg-accent/15 text-paper" : "border-paper/25 text-paper/70"}`}
    >
      {children}
    </li>
  );
}

function Toggle<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-3">
      <span className="eyebrow text-paper/60">{label}</span>
      <div className="flex rounded-full border border-paper/30 p-1">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={`caps rounded-full px-3 py-2 transition-colors duration-300 ease-out-expo focus-visible:outline-2 focus-visible:outline-paper ${value === o.value ? "bg-paper text-ink" : "text-paper/80 hover:text-paper"}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
