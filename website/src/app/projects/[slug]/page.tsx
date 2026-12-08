import type { Metadata } from "next";
import { BackPill } from "@/components/back-pill";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/project-detail";
import { ProjectStory } from "@/components/project-story";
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
      <BackPill href="/projects" label="All projects" />
      <main id="main" className="min-h-svh bg-ink">
        {project.storyline ? (
          <ProjectStory project={project} story={project.storyline} index={index} count={allProjects.length} next={next} />
        ) : (
          <ProjectDetail project={project} index={index} count={allProjects.length} next={next} />
        )}
      </main>
    </>
  );
}
