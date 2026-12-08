import type { Metadata } from "next";
import { FluidTrail } from "@/components/fluid-trail";
import { TransitionLink } from "@/components/page-transition";
import { InView } from "@/components/in-view";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ProjectIndex } from "@/components/project-index";
import { site } from "@/data/site";
import { placeholderImage, projectIndex } from "@/data/projects";
import { allProjects, work } from "@/data/work";

export const metadata: Metadata = {
  title: `Projects | ${site.name}`,
  description: projectIndex.intro,
};

/**
 * All projects (after lusion.co/projects): the same dark sheet and smoke trail as the home page's
 * Projects section, then every project as tiles to search, filter and sort (ProjectIndex,
 * data in `data/projects.ts`). A fixed pill leads back home.
 */
export default function ProjectsPage() {
  const count = String(projectIndex.entries.length).padStart(2, "0");
  // Real covers for the projects with pages, placeholders for the rest.
  const images = Object.fromEntries(
    projectIndex.entries.map((p) => {
      const cover = allProjects.find((w) => p.href === `/projects/${w.slug}`)?.cover;
      const image = cover ? { src: cover.src, width: cover.width, height: cover.height, placeholder: cover.src.startsWith("http") } : placeholderImage(p.id);
      return [p.id, image];
    }),
  );
  return (
    <>
      <SmoothScroll />
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-4 lg:px-12 lg:py-6">
        <TransitionLink
          href="/#projects"
          className="group caps pointer-events-auto inline-flex items-center gap-3 rounded-full border border-paper/70 bg-ink/60 px-4 py-3 text-paper backdrop-blur-md transition duration-300 ease-out-expo hover:border-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper active:scale-98"
        >
          <svg
            aria-hidden
            viewBox="0 0 32 32"
            className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1 motion-reduce:transition-none"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M27 16H5M13 8l-8 8 8 8" />
          </svg>
          Home
        </TransitionLink>
      </header>
      <main id="main" className="relative min-h-svh overflow-x-clip bg-ink px-4 pt-32 pb-24 lg:px-12 lg:pt-40">
        <FluidTrail />
        <div className="relative mx-auto max-w-7xl">
          <InView className="grid gap-8 border-b border-dashed border-paper/20 pb-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:pb-16">
            <div data-rise data-blur className="flex flex-col gap-4">
              <p className="eyebrow text-paper/60">{projectIndex.eyebrow}</p>
              <h1 className="flex items-start gap-3 lg:gap-6">
                <span className="display-poster text-paper">{work.heading}</span>
                <span aria-hidden className="display-3 pt-1 text-paper/60 lg:pt-3">
                  {count}
                </span>
                <span className="sr-only">, {projectIndex.entries.length} projects</span>
              </h1>
            </div>
            <p data-rise data-blur className="body-lg max-w-md text-pretty text-paper/70 [--rise-delay:120ms] lg:pb-3 lg:text-right">
              {projectIndex.intro}
            </p>
          </InView>

          <div className="pt-12 lg:pt-16">
            <ProjectIndex entries={projectIndex.entries} images={images} />
          </div>
        </div>
      </main>
    </>
  );
}
