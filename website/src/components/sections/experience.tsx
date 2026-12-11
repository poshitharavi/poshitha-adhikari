import { experience } from "@/data/experience";
import { projectIndex } from "@/data/projects";
import { FluidTrail } from "../fluid-trail";
import { InView } from "../in-view";
import { ExperienceRecord, type RecordRow } from "../experience-record";

/**
 * Experience: the record of workplaces, after the results table on landonorris.com (owner's
 * screen recording), in this site's own way: on black like Projects, every workplace a row with
 * the company in Anton, the years, the role, the field and how many of its projects are on the
 * site. Hover: a white marker sweeps across the row (the same marker as About's key phrases) and
 * the workplace's photo follows the pointer, tilting as it moves. A row opens the Projects page
 * on that workplace's projects. Moving the mouse stirs the same liquid trail as Projects
 * (FluidTrail) behind the rows. Data in `data/experience.ts`.
 */
export function Experience({ index }: { index: number }) {
  const rows: RecordRow[] = experience.workplaces.map((w) => {
    const count = projectIndex.entries.filter((p) =>
      "q" in w.projects ? p.org.toLowerCase().includes(w.projects.q.toLowerCase()) : p.kind === w.projects.kind,
    ).length;
    const href = "q" in w.projects ? `/projects?q=${encodeURIComponent(w.projects.q)}` : `/projects?kind=${encodeURIComponent(w.projects.kind)}`;
    return { ...w, count, href };
  });

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-ink px-4 pt-16 pb-24 lg:px-12 lg:pt-24 lg:pb-32"
    >
      <FluidTrail />
      <div className="relative mx-auto max-w-7xl">
        <InView className="grid gap-8 border-b border-dashed border-paper/20 pb-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:pb-16">
          <div data-rise data-blur className="flex flex-col gap-4">
            <p className="eyebrow text-paper/60">
              {String(index).padStart(2, "0")} · Experience
            </p>
            <h2 id="experience-heading" className="flex flex-col">
              <span className="script-1 relative z-10 -mb-3 -rotate-3 text-paper/80 lg:-mb-6">{experience.script}</span>
              <span className="display-poster text-paper">{experience.heading}</span>
            </h2>
          </div>
          <p data-rise data-blur className="body-lg max-w-md text-pretty text-paper/70 [--rise-delay:120ms] lg:pb-3 lg:text-right">
            {experience.intro}
          </p>
        </InView>

        <ExperienceRecord rows={rows} />
      </div>
    </section>
  );
}
