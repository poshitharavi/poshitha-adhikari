"use client";

import Image from "next/image";
import { TransitionLink } from "./page-transition";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { usesTech, type ProjectEntry, type ProjectKind, type TileImage } from "@/data/projects";
import { InView } from "./in-view";
import { RollText } from "./ui/roll-text";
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
 * All projects as tiles (the /projects page), built like the home page's cards (WorkCard): they
 * blur and rise in, phone screens stand on a blurred copy of themselves, the kind of work and the
 * status sit under the picture, and the name rolls letter by letter on hover. On top of that: search by name,
 * company, kind of product or technology; filter company work or side projects; sort by year or
 * name. `?q=` and `?kind=` (Experience's rows) start with a search or a filter; `?tech=React`
 * (About's stack links) shows only the projects built with that tool, until
 * cleared. Each tile shows who it was built with ("Team", "Agile sprints") and the stack as logos.
 * Tiles with a page link to it.
 */
export function ProjectIndex({
  entries,
  images,
  statuses = {},
}: {
  entries: readonly ProjectEntry[];
  images: Record<string, TileImage>;
  /** The status of the projects with a page ("Delivered", "Live"), as on the home page's cards. */
  statuses?: Record<string, string>;
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("newest");
  const [kind, setKind] = useState<ProjectKind | "all">("all");
  const [tech, setTech] = useState<string | null>(null);
  const search = useDeferredValue(query.trim().toLowerCase());

  // Filters from links on the home page, read once on arrival (the page itself is static):
  // `tech` from About's stack, `q` (a search) and `kind` from Experience's rows.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("tech");
    const q = params.get("q");
    const k = params.get("kind");
    /* eslint-disable react-hooks/set-state-in-effect -- the URL is only known in the browser */
    if (t) setTech(t);
    if (q) setQuery(q);
    if (k === "Company" || k === "Side project") setKind(k);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);
  const clearTech = () => {
    setTech(null);
    window.history.replaceState(window.history.state, "", window.location.pathname);
  };

  const shown = useMemo(() => {
    const words = search.split(/\s+/).filter(Boolean);
    const list = entries.filter(
      (p) =>
        (kind === "all" || p.kind === kind) &&
        (!tech || usesTech(p.stack, tech)) &&
        words.every((w) => haystack(p).includes(w)),
    );
    const end = (p: ProjectEntry) => p.to ?? NOW;
    // Same years: the order in the data (newest first), reversed for oldest first.
    const order = (p: ProjectEntry) => entries.indexOf(p);
    return [...list].sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      const byYear = end(b) - end(a) || b.from - a.from || order(a) - order(b);
      return sort === "newest" ? byYear : -byYear;
    });
  }, [entries, search, sort, kind, tech]);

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

      <div className="flex flex-wrap items-center gap-3 pt-6">
        <p aria-live="polite" className="eyebrow text-paper/60">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
          {tech && <span className="sr-only">, built with {tech}</span>}
        </p>
        {tech && (
          <button
            type="button"
            onClick={clearTech}
            aria-label={`Built with ${tech}: show every project`}
            className="tech-label inline-flex items-center gap-2 rounded-full bg-paper py-1.5 pr-2.5 pl-3 text-ink transition duration-300 ease-out-expo hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper active:scale-98"
          >
            Built with {tech}
            <svg aria-hidden viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        )}
      </div>

      {shown.length === 0 ? (
        <div className="flex flex-col items-start gap-4 py-16">
          <p className="body-lg text-paper/70">Nothing matches “{query}”.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setKind("all");
              clearTech();
            }}
            className="caps rounded-full border border-paper/70 px-4 py-3 text-paper transition duration-300 ease-out-expo hover:border-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper active:scale-98"
          >
            Clear search
          </button>
        </div>
      ) : (
        <ul className="grid gap-x-8 gap-y-16 pt-8 md:grid-cols-2 lg:gap-y-20">
          {shown.map((p, i) => (
            <li key={p.id}>
              <Tile project={p} image={images[p.id]} status={statuses[p.id]} delay={(i % 2) * 120} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Tile({ project: p, image, status, delay }: { project: ProjectEntry; image: TileImage; status?: string; delay: number }) {
  const phone = image.height > image.width;
  const alt = image.placeholder ? "" : `${p.name}, a screen from the project`;
  const nameId = `${p.id}-tile`;
  const body = (
    <>
      <div className="card-glow relative aspect-[16/10] overflow-hidden rounded-xl border border-paper/10 bg-ink-raised">
        {phone ? (
          <>
            <Image src={image.src} alt="" aria-hidden fill sizes="(min-width: 768px) 50vw, 100vw" className="scale-125 object-cover opacity-40 blur-2xl" />
            <Image
              src={image.src}
              alt={alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 768px) 15vw, 40vw"
              className="absolute top-[8%] left-1/2 h-[84%] w-auto -translate-x-1/2 rounded-2xl ring-4 ring-ink transition-transform duration-700 ease-out-expo group-hover:scale-[1.04] motion-reduce:transition-none"
            />
          </>
        ) : (
          <Image
            src={image.src}
            alt={alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.04] motion-reduce:transition-none"
          />
        )}
        <p className="tech-label absolute top-4 left-4 rounded-full bg-ink/70 px-3 py-1 text-paper backdrop-blur-md">{years(p)}</p>
      </div>
      <div className="flex items-center justify-between gap-4 pt-4">
        <p className="eyebrow truncate text-paper/50">{p.hideOrg ? (p.kind === "Company" ? "Company work" : "Side project") : `${p.org} · ${p.category}`}</p>
        {status && (
          <p className="eyebrow inline-flex shrink-0 items-center gap-2 text-paper/60">
            <span aria-hidden className="size-1.5 rounded-full bg-current" />
            {status}
          </p>
        )}
      </div>
      <h2 id={nameId} className="display-3 pt-2 text-paper">
        <span className="sr-only">{p.name}</span>
        <RollText text={p.name} />
      </h2>
      <div className="flex flex-col gap-4 pt-4">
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
  const rise = { "--rise-delay": `${delay}ms` } as React.CSSProperties;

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
      <InView>
        <div data-rise data-blur style={rise} className="group group/tile relative">
          {body}
          {live}
        </div>
      </InView>
    );
  return (
    <InView>
      <div data-rise data-blur style={rise} className="group/tile relative">
        <TransitionLink
          data-cursor="view"
          href={p.href}
          aria-labelledby={nameId}
          className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-paper"
        >
          {body}
        </TransitionLink>
        {live}
      </div>
    </InView>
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
