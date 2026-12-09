import type { Project, Story } from "@/data/work";
import { InView } from "./in-view";
import { GalleryNext } from "./project-detail";
import { TransitionLink } from "./page-transition";
import { RollText } from "./ui/roll-text";
import { ShotImage } from "./ui/shot-image";
import { TechList } from "./ui/tech-list";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A project on one page: the name across the top, then one large description of what the
 * application is, the technologies and what the work gave (words light up as they scroll past,
 * special points all marked at once in black on white on arriving) with the summary beside it
 * on the right (facts and stack, sticky on large screens). Below, the pictures run down the page
 * as a flow: smaller, numbered, alternating either side of a dashed line, each rising into place
 * as it scrolls in. Then the next project. With `layout: "sideways"` the whole page is instead one
 * row that slides sideways (StoryGallery). Used when a project has `storyline`.
 */
export function ProjectStory({
  project,
  story,
  next,
}: {
  project: Project;
  story: Story;
  next: Project;
}) {
  if (story.layout === "sideways") return <StoryGallery project={project} story={story} next={next} />;
  return (
    <article aria-labelledby="project-title" className="pt-32 pb-24 lg:pt-44">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <StoryIntro project={project} story={story} />

        {story.shots.length === 0 ? null : (
          <ol aria-label="Pictures" className="story-flow relative mt-24 flex flex-col gap-16 lg:mt-36 lg:gap-6">
            {story.shots.map((shot, i) => (
              <li key={shot.src} className="story-flow-item relative pl-10 lg:w-1/2 lg:not-first:-mt-20 lg:pl-0 lg:odd:self-start lg:odd:pr-16 lg:even:self-end lg:even:pl-16">
                <figure className="flex flex-col gap-4">
                  <figcaption className="flex items-baseline gap-3">
                    <span className="label text-white">{pad(i + 1)}</span>
                    <span className="eyebrow text-paper/70">{shot.caption}</span>
                  </figcaption>
                  <div className={`story-shot ${shot.notes ? "max-w-xl max-lg:pr-24 lg:pr-36" : "max-w-md"}`}>
                    <ShotImage shot={shot} sizes="(min-width: 1024px) 28rem, 85vw" />
                  </div>
                </figure>
              </li>
            ))}
          </ol>
        )}
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <TransitionLink
          data-cursor="view"
          href={`/projects/${next.slug}`}
          aria-labelledby="next-project"
          className="group mt-24 flex items-center justify-between gap-8 border-t border-dashed border-paper/20 pt-10 text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper lg:mt-32"
        >
          <div className="flex flex-col gap-2">
            <p className="eyebrow text-paper/60">Next project</p>
            <p id="next-project" className="display-3 text-paper lg:display-2">
              <span className="sr-only">Next project: {next.name}</span>
              <RollText text={next.title} />
            </p>
          </div>
          <span className="flex size-16 shrink-0 items-center justify-center rounded-full border border-paper/40 transition-colors duration-300 ease-out-expo group-hover:border-paper group-hover:bg-paper group-hover:text-ink lg:size-20">
            <svg
              aria-hidden
              viewBox="0 0 32 32"
              className="size-7 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 motion-reduce:transition-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 16h22M19 8l8 8-8 8" />
            </svg>
          </span>
        </TransitionLink>
      </div>
    </article>
  );
}


/** The name, then the description with the summary (facts and stack) beside it. `compact`: for
 *  the first panel of a sideways row, which must fit the screen's height. */
function StoryIntro({ project, story, compact = false }: { project: Project; story: Story; compact?: boolean }) {
  return (
    <>
      <header className="flex flex-col gap-6">
        <div className="reveal flex flex-wrap items-center gap-4">
          <p className="eyebrow text-paper/60">{project.year}</p>
          <p className="eyebrow rounded-full border border-accent/70 px-3 py-1 text-accent-light">{story.context}</p>
        </div>
        <h1 id="project-title" className={`mask-reveal display-2 text-balance text-paper ${compact ? "" : "lg:display-1"}`}>
          <span className="[--reveal-delay:80ms]">{project.title}</span>
        </h1>
      </header>

      <div className={`grid gap-16 border-t border-dashed border-paper/20 lg:grid-cols-12 lg:gap-8 ${compact ? "mt-8 pt-8" : "mt-16 pt-12 lg:mt-24 lg:pt-16"}`}>
        <InView afterCover className="story-description flex flex-col gap-10 lg:col-span-8">
          {story.description.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-pretty text-paper">
              {paragraph.split(/(\*[^*]+\*)/).map((part, i) =>
                part.startsWith("*") ? (
                  <mark key={i} className="story-mark">
                    {part.slice(1, -1)}
                  </mark>
                ) : (
                  part
                    .split(/(\s+)/)
                    .map((word, j) => (/\s/.test(word) || !word ? word : <span key={`${i}-${j}`} className="story-word">{word}</span>))
                ),
              )}
            </p>
          ))}
        </InView>

        <aside
          aria-label="Summary"
          className={`reveal flex flex-col gap-8 self-start [--reveal-delay:240ms] lg:col-span-4 lg:border-l lg:border-dashed lg:border-paper/20 lg:pl-8 ${compact ? "" : "lg:sticky lg:top-28"}`}
        >
          <dl className={`grid grid-cols-2 gap-x-6 gap-y-5 ${compact ? "" : "lg:grid-cols-1"}`}>
            {story.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1">
                <dt className="eyebrow text-paper/60">{fact.label}</dt>
                <dd className="label text-paper">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-4 border-t border-dashed border-paper/20 pt-6">
            <p className="eyebrow text-paper/60">Stack</p>
            <TechList items={project.stack} surface="dark" columns={2} />
          </div>
        </aside>
      </div>
    </>
  );
}

/** Panel widths in the sideways row: the intro and the next project card (globals.css). */
const INTRO = "min(68rem, 80vw)";
const PANEL = "min(34rem, 38vw)";
/** Picture height in the row, the gap between items and the row's side padding (globals.css, project gallery). */
const SHOT_SVH = 68;
const GAP = 2;
const PAD = 3;

/**
 * `layout: "sideways"`, after the gallery project pages (ProjectDetail): the whole page is one row
 * that pins and slides sideways as you scroll down, on landscape screens from 1024px: first the
 * intro as on the other story pages (name, description, summary), then the pictures, numbered,
 * then the next project. Elsewhere it is one column. The row's width is worked out from the
 * pictures' sizes so the section is exactly as tall as the row is wide.
 */
function StoryGallery({ project, story, next }: { project: Project; story: Story; next: Project }) {
  const ratios = story.shots.reduce((sum, s) => sum + s.width / s.height, 0);
  const items = story.shots.length + 2;
  const rowWidth = `calc(${INTRO} + ${PANEL} + ${(ratios * SHOT_SVH).toFixed(2)}svh + ${(items - 1) * GAP + 2 * PAD}rem)`;
  return (
    <section aria-labelledby="project-title" className="gallery" style={{ "--row-w": rowWidth } as React.CSSProperties}>
      <div className="gallery-pin">
        <div className="gallery-row story-gallery-row">
          <div className="gallery-panel story-gallery-intro">
            <StoryIntro project={project} story={story} compact />
          </div>
          {story.shots.map((shot, i) => (
            <figure key={shot.src} className="gallery-shot">
              <ShotImage shot={shot} preload={i === 0} sizes="(min-width: 1024px) 70vw, 100vw" />
              <figcaption className="eyebrow flex gap-3 pt-3 text-paper/60">
                <span className="text-white">{pad(i + 1)}</span>
                {shot.caption}
              </figcaption>
            </figure>
          ))}
          <GalleryNext next={next} />
        </div>
      </div>
    </section>
  );
}
