import type { ReactNode } from "react";
import { work } from "@/data/work";
import { FluidTrail } from "../fluid-trail";
import { InView } from "../in-view";
import { WorkCard } from "../work-card";
import { DotButton } from "../ui/dot-button";

/**
 * Projects (file kept as work.tsx): the projects as a card grid after lusion.co/projects (docs/sections.md, section 3).
 * It arrives as a layer: a near black sheet that rises over About while About stays put and
 * dissolves, widening to full width as it covers (the "cover", globals.css). The page starts
 * with 100svh of overlap so the cover has room (`-mt-[100svh]`, matched by the story's cover room).
 * Each card opens its project page. Moving the mouse stirs a warm smoke trail behind the grid
 * (FluidTrail, after lusion.co/projects). `children` (Experience) follow inside the same black
 * sheet, so the page flows on without a seam and the one trail runs behind both. Copy and
 * projects in `data/work.ts`.
 *
 * Plain elements with the text style utilities, not the typography components: those carry
 * colours for light surfaces, and this section is dark.
 */
export function Work({ index, children }: { index: number; children?: ReactNode }) {
  const count = String(work.projects.length).padStart(2, "0");
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="work-cover relative z-20 -mt-[100svh] overflow-x-clip rounded-t-3xl bg-ink px-4 pt-16 pb-24 lg:px-12 lg:pt-24"
    >
      <FluidTrail />
      <div className="relative mx-auto max-w-7xl">
        <InView className="grid gap-8 border-b border-dashed border-paper/20 pb-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:pb-16">
          <div data-rise data-blur className="flex flex-col gap-4">
            <p className="eyebrow text-paper/60">{String(index).padStart(2, "0")} · {work.eyebrow}</p>
            <h2 id="projects-heading" className="flex items-start gap-3 lg:gap-6">
              <span className="display-poster text-paper">{work.heading}</span>
              <span aria-hidden className="display-3 pt-1 text-paper/60 lg:pt-3">
                {count}
              </span>
              <span className="sr-only">, {work.projects.length} projects</span>
            </h2>
          </div>
          <div data-rise data-blur className="flex max-w-md flex-col gap-6 [--rise-delay:120ms] lg:items-end lg:pb-3 lg:text-right">
            <svg
              aria-hidden
              viewBox="0 0 32 32"
              className="hidden size-10 text-paper lg:block"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 8 24 24M24 11v13H11" />
            </svg>
            <p className="body-lg text-pretty text-paper/70">{work.intro}</p>
          </div>
        </InView>

        <ul className="grid gap-x-8 gap-y-16 pt-12 md:grid-cols-2 lg:gap-y-20 lg:pt-16">
          {work.projects.map((project, i) => (
            <li key={project.slug}>
              <WorkCard project={project} delay={(i % 2) * 120} />
            </li>
          ))}
        </ul>

        <div className="flex justify-center pt-20">
          <DotButton href={work.all.href}>{work.all.label}</DotButton>
        </div>
      </div>
      {children}
    </section>
  );
}
