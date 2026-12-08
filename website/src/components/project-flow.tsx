import type { Flow, Project } from "@/data/work";
import { TransitionLink } from "./page-transition";
import { ProjectSlides } from "./project-slides";
import { RollText } from "./ui/roll-text";
import { TechList } from "./ui/tech-list";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A project on one short page: the name, two lines, the facts and the stack, then the project as
 * slides to click through (ProjectSlides), then the next project. Used when a project has `flow`;
 * the others keep the sideways gallery (ProjectDetail).
 */
export function ProjectFlow({
  project,
  flow,
  index,
  count,
  next,
}: {
  project: Project;
  flow: Flow;
  index: number;
  count: number;
  next: Project;
}) {
  return (
    <article aria-labelledby="project-title" className="mx-auto flex max-w-7xl flex-col gap-16 px-6 pt-32 pb-24 lg:gap-20 lg:px-12 lg:pt-40">
      <header className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="reveal flex flex-wrap items-center gap-4">
            <p className="eyebrow text-paper/60">
              {pad(index + 1)} / {pad(count)} · {project.category} · {project.year}
            </p>
            <p className="eyebrow rounded-full border border-accent/70 px-3 py-1 text-accent-light">{flow.context}</p>
          </div>
          <h1 id="project-title" className="mask-reveal display-2 text-balance text-paper lg:display-1">
            <span className="[--reveal-delay:80ms]">{project.title}</span>
          </h1>
          <div className="reveal flex max-w-2xl flex-col gap-3 [--reveal-delay:200ms]">
            <p className="body-lg text-pretty text-paper/90">{project.summary}</p>
            <p className="body-lg text-pretty text-paper/65">{project.story}</p>
          </div>
        </div>
        <div className="reveal flex flex-col gap-6 border-t border-dashed border-paper/20 pt-6 [--reveal-delay:320ms] lg:col-span-4 lg:col-start-9 lg:self-end">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
            {flow.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1">
                <dt className="eyebrow text-paper/60">{fact.label}</dt>
                <dd className="label text-paper">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <TechList items={project.stack} surface="dark" columns={2} />
        </div>
      </header>

      <ProjectSlides slides={flow.slides} />

      <TransitionLink
        data-cursor="view"
        href={`/projects/${next.slug}`}
        aria-labelledby="next-project"
        className="group flex items-center justify-between gap-8 border-t border-dashed border-paper/20 pt-10 text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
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
    </article>
  );
}
