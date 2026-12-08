import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/work";
import { PillButton } from "./ui/pill-button";
import { RollText } from "./ui/roll-text";
import { TechList } from "./ui/tech-list";

/** Panel width in the sideways row: the intro and the next project card. */
const PANEL = "min(34rem, 38vw)";
/** Screen height in the sideways row (globals.css, `.gallery-shot img`). */
const SHOT_SVH = 68;
/** Gap between items and the row's side padding, in rem (globals.css, `.gallery-row`). */
const GAP = 2;
const PAD = 3;

/**
 * A project page after Lusion's: one row holding the intro (name, what it is, role, stack,
 * link), the screens, and a card for the next project. On landscape screens from 1024px the
 * page pins and the row slides sideways as you scroll down (globals.css, project gallery);
 * elsewhere it is one column. The row's width is worked out from the screens' sizes so the
 * section can be exactly as tall as the row is wide.
 */
export function ProjectDetail({
  project,
  index,
  count,
  next,
}: {
  project: Project;
  index: number;
  count: number;
  next: Project;
}) {
  const ratios = project.gallery.reduce((sum, s) => sum + s.width / s.height, 0);
  const items = project.gallery.length + 2;
  const rowWidth = `calc(2 * ${PANEL} + ${(ratios * SHOT_SVH).toFixed(2)}svh + ${(items - 1) * GAP + 2 * PAD}rem)`;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      aria-labelledby="project-title"
      className="gallery"
      style={{ "--row-w": rowWidth } as React.CSSProperties}
    >
      <div className="gallery-pin">
        <div className="gallery-row">
          <div className="gallery-panel">
            <p className="eyebrow reveal text-paper/60">
              {pad(index + 1)} / {pad(count)} · {project.category} · {project.year}
            </p>
            <h1 id="project-title" className="mask-reveal display-2 text-balance text-paper">
              <span className="[--reveal-delay:80ms]">{project.title}</span>
            </h1>
            <div className="reveal flex flex-col gap-4 [--reveal-delay:200ms]">
              <p className="body-lg text-pretty text-paper/85">{project.summary}</p>
              <p className="body text-pretty text-paper/65">{project.story}</p>
            </div>
            <dl className="reveal grid grid-cols-2 gap-6 border-t border-dashed border-paper/20 pt-6 [--reveal-delay:320ms]">
              <div className="flex flex-col gap-1">
                <dt className="eyebrow text-paper/60">Role</dt>
                <dd className="label text-paper">{project.role}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="eyebrow text-paper/60">Status</dt>
                <dd className="label inline-flex items-center gap-2 text-paper">
                  <span aria-hidden className="size-1.5 rounded-full bg-paper/85" />
                  {project.status}
                </dd>
              </div>
              <div className="col-span-2 flex flex-col gap-3">
                <dt className="eyebrow text-paper/60">Stack</dt>
                <dd>
                  <TechList items={project.stack} surface="dark" />
                </dd>
              </div>
            </dl>
            <div className="reveal flex flex-wrap items-center gap-6 [--reveal-delay:440ms]">
              {project.link ? (
                <PillButton href={project.link.href} external tone="light">
                  {project.link.label}
                </PillButton>
              ) : null}
              <p className="gallery-hint eyebrow text-paper/50">Scroll to explore →</p>
            </div>
          </div>

          {project.gallery.map((shot, i) => {
            const phone = shot.height > shot.width;
            const frame = shot.bare ? "" : `border border-paper/10 ${phone ? "rounded-3xl ring-4 ring-ink-raised" : "rounded-xl"}`;
            return (
              <figure key={shot.src} className="gallery-shot reveal" data-phone={phone || undefined} style={{ "--reveal-delay": `${300 + i * 120}ms` } as React.CSSProperties}>
                <div className="relative">
                  <Image
                    src={shot.src}
                    width={shot.width}
                    height={shot.height}
                    alt={shot.alt}
                    preload={i === 0}
                    loading={i === 0 ? undefined : "eager"}
                    sizes={phone ? "(min-width: 1024px) 25vw, 80vw" : "(min-width: 1024px) 70vw, 100vw"}
                    className={frame}
                  />
                  {shot.notes?.map((note) => (
                    <span
                      key={note.text}
                      aria-hidden
                      className="label absolute flex -translate-y-1/2 items-center gap-2 whitespace-nowrap text-paper max-lg:text-[10px] lg:gap-3"
                      style={{ left: `${note.x * 100}%`, top: `${note.y * 100}%` }}
                    >
                      <span className="h-px w-3 bg-copper lg:w-10" />
                      {note.text}
                    </span>
                  ))}
                </div>
                <figcaption className="eyebrow flex gap-3 pt-3 text-paper/50">
                  {shot.bare ? <span className="text-copper">{pad(i + 1)}</span> : null}
                  {shot.caption}
                </figcaption>
              </figure>
            );
          })}

          <Link
            href={`/projects/${next.slug}`}
            aria-labelledby="next-project"
            className="gallery-panel gallery-next group justify-between rounded-xl bg-paper p-8 text-ink transition-colors duration-300 ease-out-expo hover:bg-paper/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
          >
            <p className="eyebrow text-ink">Next project</p>
            <div className="flex flex-col gap-4">
              <p id="next-project" className="display-3 text-ink lg:display-2">
                <span className="sr-only">Next project: {next.name}</span>
                <RollText text={next.title} />
              </p>
              <p className="eyebrow text-ink">
                {next.category} · {next.status}
              </p>
            </div>
            <svg
              aria-hidden
              viewBox="0 0 32 32"
              className="size-10 self-end transition-transform duration-500 ease-out-expo group-hover:translate-x-2 motion-reduce:transition-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 16h22M19 8l8 8-8 8" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
