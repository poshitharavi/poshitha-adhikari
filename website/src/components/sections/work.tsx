import { work } from "@/data/work";
import { InView } from "../in-view";
import { ProjectPoster } from "../project-poster";
import { PillButton } from "../ui/pill-button";
import { Display, Eyebrow, Script, Text } from "../ui/typography";

/**
 * Work: four sample projects as stacked posters (docs/sections.md, section 3).
 * Opens as a cream sheet with rounded top corners that slides up over the last 96px of the
 * scroll story's typing loop (About's bottom padding), so the film visibly ends here; nothing
 * in this section is video. Each poster sticks and the next one slides over it (globals.css,
 * poster stack). Copy and projects in `data/work.ts`.
 */
export function Work({ index }: { index: number }) {
  const count = work.projects.length;
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative z-10 -mt-24 rounded-t-3xl bg-cream px-4 pt-24 pb-24 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <InView className="flex flex-col gap-6 pb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pb-20">
          <div data-rise className="flex flex-col gap-4">
            <Eyebrow>{String(index).padStart(2, "0")} · Work</Eyebrow>
            <h2 id="work-heading" className="flex flex-col">
              <Script level={2} className="relative z-10 -mb-2 -rotate-3 lg:-mb-4">
                {work.script}
              </Script>{" "}
              <Display as="span" className="block">
                {work.heading}
              </Display>
            </h2>
          </div>
          <Text data-rise size="lg" className="max-w-md text-espresso [--rise-delay:120ms] lg:pb-2">
            {work.intro}
          </Text>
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
          <PillButton href={work.allWork.href}>{work.allWork.label}</PillButton>
          <Eyebrow>{work.allWork.note}</Eyebrow>
        </div>
      </div>
    </section>
  );
}
