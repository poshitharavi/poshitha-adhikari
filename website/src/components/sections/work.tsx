import { work } from "@/data/work";
import { InView } from "../in-view";
import { ProjectPoster } from "../project-poster";
import { PillButton } from "../ui/pill-button";

/**
 * Work: four sample projects as stacked posters (docs/sections.md, section 3).
 * Opens as a near black sheet with rounded top corners that slides up over the last 96px of the
 * scroll story's typing loop (About's bottom padding), so the film visibly ends here; nothing
 * in this section is video. Each poster sticks and the next one tilts in over it (globals.css,
 * poster stack). Copy and projects in `data/work.ts`.
 *
 * Plain elements with the text style utilities, not the typography components: those carry
 * colours for light surfaces, and this section is dark.
 */
export function Work({ index }: { index: number }) {
  const count = work.projects.length;
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative z-10 -mt-24 overflow-x-clip rounded-t-3xl bg-ink px-4 pt-24 pb-24 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <InView className="flex flex-col gap-6 pb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pb-20">
          <div data-rise className="flex flex-col gap-4">
            <p className="eyebrow text-sand">{String(index).padStart(2, "0")} · Work</p>
            <h2 id="work-heading" className="flex flex-col">
              <span className="script-2 relative z-10 -mb-2 block -rotate-3 text-sand lg:-mb-4">{work.script}</span>{" "}
              <span className="display-1 block text-cream">{work.heading}</span>
            </h2>
          </div>
          <p className="body-lg max-w-md text-pretty text-cream/70 [--rise-delay:120ms] lg:pb-2" data-rise>
            {work.intro}
          </p>
        </InView>

        <ol className="poster-stack">
          {work.projects.map((project, i) => (
            <li key={project.slug} className="poster-slot" style={{ "--i": i } as React.CSSProperties}>
              <ProjectPoster project={project} index={i} count={count} />
            </li>
          ))}
        </ol>

        {/* The page with all work comes later; until then the pill is disabled, never a dead link. */}
        <div className="flex flex-col items-center gap-3 pt-10 text-center">
          <PillButton href={work.allWork.href} tone="light">
            {work.allWork.label}
          </PillButton>
          <p className="eyebrow text-sand/80">{work.allWork.note}</p>
        </div>
      </div>
    </section>
  );
}
