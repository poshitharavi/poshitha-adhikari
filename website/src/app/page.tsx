import { Hero, StoryStart } from "@/components/hero";
import { About } from "@/components/sections/about";
import { SectionStub } from "@/components/section-stub";
import { SiteNav } from "@/components/site-nav";
import { Story } from "@/components/story";
import { site } from "@/data/site";

export default function Home() {
  const [, ...rest] = site.sections;

  return (
    <>
      <SiteNav sections={site.sections} />
      <main id="main">
        {/* Hero, the scroll story, and About over the pinned typing loop. */}
        <Story
          start={<StoryStart />}
          after={<About index={1} />}
        >
          <Hero />
        </Story>
        {/* Placeholders until each section is built (docs/sections.md). */}
        {rest.map((s, i) => (
          <SectionStub key={s.id} id={s.id} index={i + 2} label={s.label} />
        ))}
      </main>
    </>
  );
}
