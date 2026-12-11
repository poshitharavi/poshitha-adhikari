import Image from "next/image";
import { TransitionLink } from "./page-transition";
import type { Project } from "@/data/work";
import { InView } from "./in-view";
import { RollText } from "./ui/roll-text";
import { TechList } from "./ui/tech-list";

/**
 * One project in the Projects grid, after lusion.co/projects: a rounded picture, the category with
 * the status, the name in Anton, and the stack as logos (TechList). The whole card links to the
 * project page. Hover: the picture zooms a little and the name rolls letter by letter. Blurs in
 * the first time it scrolls into view. Phone screens stand on a blurred copy of themselves.
 */
export function WorkCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  const { cover } = project;
  const phone = cover.height > cover.width;

  return (
    <InView>
      <TransitionLink
        data-cursor="view"
        href={`/projects/${project.slug}`}
        aria-labelledby={`${project.slug}-card`}
        data-rise
        data-blur
        style={{ "--rise-delay": `${delay}ms` } as React.CSSProperties}
        className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-paper"
      >
        <div className="card-glow relative aspect-[16/10] overflow-hidden rounded-xl border border-paper/10 bg-ink-raised">
          {phone ? (
            <>
              <Image
                src={cover.src}
                alt=""
                aria-hidden
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="scale-125 object-cover opacity-40 blur-2xl"
              />
              <Image
                src={cover.src}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                sizes="(min-width: 768px) 15vw, 40vw"
                className="absolute top-[8%] left-1/2 h-[84%] w-auto -translate-x-1/2 rounded-2xl ring-4 ring-ink transition-transform duration-700 ease-out-expo group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            </>
          ) : (
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.04] motion-reduce:transition-none"
            />
          )}
        </div>

        <div className="flex items-center justify-between gap-4 pt-4">
          <p className="eyebrow truncate text-paper/50">{project.category}</p>
          <p className="eyebrow inline-flex shrink-0 items-center gap-2 text-paper/60">
            <span aria-hidden className="size-1.5 rounded-full bg-current" />
            {project.status}
          </p>
        </div>
        <h3 id={`${project.slug}-card`} className="display-3 pt-2 text-paper">
          <span className="sr-only">{project.name}</span>
          <RollText text={project.title} />
        </h3>
        <TechList items={project.stack} surface="dark" size="sm" className="pt-4" />
      </TransitionLink>
    </InView>
  );
}
