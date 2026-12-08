import { work } from "@/data/work";
import { FluidTrail } from "../fluid-trail";
import { InView } from "../in-view";
import { WorkCard } from "../work-card";
import { PillButton } from "../ui/pill-button";

/**
 * Work: the projects as a card grid after lusion.co/projects (docs/sections.md, section 3).
 * It arrives as a layer: a near black sheet that rises over About while About stays put and
 * dissolves, widening to full width as it covers (the "cover", globals.css). The page starts
 * with 100svh of overlap so the cover has room (`-mt-[100svh]`, matched by the story's cover room).
 * Each card opens its project page. Moving the mouse stirs a warm smoke trail behind the grid
 * (FluidTrail, after lusion.co/projects). Copy and projects in `data/work.ts`.
 *
 * Plain elements with the text style utilities, not the typography components: those carry
 * colours for light surfaces, and this section is dark.
 */
export function Work({ index }: { index: number }) {
  const count = String(work.projects.length).padStart(2, "0");
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="work-cover relative z-20 -mt-[100svh] overflow-x-clip rounded-t-3xl bg-ink px-4 pt-16 pb-24 lg:px-12 lg:pt-24"
    >
      <FluidTrail />
      <div className="relative mx-auto max-w-7xl">
        <InView className="grid gap-8 border-b border-dashed border-cream/20 pb-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:pb-16">
          <div data-rise data-blur className="flex flex-col gap-4">
            <p className="eyebrow text-sand">{String(index).padStart(2, "0")} · Selected work</p>
            <h2 id="work-heading" className="flex items-start gap-3 lg:gap-6">
              <span className="display-poster text-cream">{work.heading}</span>
              <span aria-hidden className="display-3 pt-1 text-sand lg:pt-3">
                {count}
              </span>
              <span className="sr-only">, {work.projects.length} projects</span>
            </h2>
          </div>
          <div data-rise data-blur className="flex max-w-md flex-col gap-6 [--rise-delay:120ms] lg:items-end lg:pb-3 lg:text-right">
            <svg
              aria-hidden
              viewBox="0 0 32 32"
              className="hidden size-10 text-cream lg:block"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 8 24 24M24 11v13H11" />
            </svg>
            <p className="body-lg text-pretty text-cream/70">{work.intro}</p>
          </div>
        </InView>

        <ul className="grid gap-x-8 gap-y-16 pt-12 md:grid-cols-2 lg:gap-y-20 lg:pt-16">
          {work.projects.map((project, i) => (
            <li key={project.slug}>
              <WorkCard project={project} delay={(i % 2) * 120} />
            </li>
          ))}
        </ul>

        {/* The page with all work comes later; until then the pill is disabled, never a dead link. */}
        <div className="flex flex-col items-center gap-3 pt-20 text-center">
          <PillButton href={work.allWork.href} tone="light">
            {work.allWork.label}
          </PillButton>
          <p className="eyebrow text-sand/80">{work.allWork.note}</p>
        </div>
      </div>
    </section>
  );
}
