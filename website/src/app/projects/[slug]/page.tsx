import type { Metadata } from "next";
import { TransitionLink } from "@/components/page-transition";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/project-detail";
import { ProjectFlow } from "@/components/project-flow";
import { SmoothScroll } from "@/components/smooth-scroll";
import { site } from "@/data/site";
import { allProjects, findProject } from "@/data/work";

/** One page per project, prerendered at build time. Unknown slugs get the 404. */
export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const found = findProject((await params).slug);
  if (!found) return {};
  const { project } = found;
  const title = `${project.name} | ${site.name}`;
  return {
    title,
    description: project.summary,
    // No og:image until the site has its domain (metadataBase), so the URL never points at localhost.
    openGraph: { title, description: project.summary, type: "article" },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const found = findProject((await params).slug);
  if (!found) notFound();
  const { project, index, next } = found;

  return (
    <>
      <SmoothScroll />
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-4 lg:px-12 lg:py-6">
        <TransitionLink
          href="/projects"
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
          All projects
        </TransitionLink>
      </header>
      <main id="main" className="min-h-svh bg-ink">
        {project.flow ? (
          <ProjectFlow project={project} flow={project.flow} index={index} count={allProjects.length} next={next} />
        ) : (
          <ProjectDetail project={project} index={index} count={allProjects.length} next={next} />
        )}
      </main>
    </>
  );
}
