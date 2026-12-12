import { Hero, StoryStart } from "@/components/hero";
import { About } from "@/components/sections/about";
import { Beyond } from "@/components/sections/beyond";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Work } from "@/components/sections/work";
import { SectionStub } from "@/components/section-stub";
import { SiteNav } from "@/components/site-nav";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Story } from "@/components/story";
import { site } from "@/data/site";

/** Section number shown in its eyebrow: its place in the nav, from 01. */
const numberOf = (id: string) => site.sections.findIndex((s) => s.id === id) + 1;

export default function Home() {
  const built = ["about", "projects", "experience", "skills", "beyond", "contact"];
  const stubs = site.sections.filter((s) => !built.includes(s.id));

  return (
    <>
      <SmoothScroll />
      <SiteNav sections={site.sections} />
      <main id="main" className="cover-scope">
        {/* Hero, the scroll story, and About over the pinned typing loop. */}
        <Story start={<StoryStart />} after={<About index={numberOf("about")} />}>
          <Hero />
        </Story>
        {/* The film ends here: Projects rises over About as a layer while About dissolves (the cover). */}
        {/* Experience, Skills, Beyond the code and Contact flow on inside the Projects sheet: one black page, one liquid trail. */}
        <Work index={numberOf("projects")}>
          <Experience index={numberOf("experience")} />
          <Skills index={numberOf("skills")} />
          <Beyond index={numberOf("beyond")} />
          <Contact index={numberOf("contact")} />
        </Work>
        {/* Placeholders until each section is built (docs/sections.md). */}
        {stubs.map((s) => (
          <SectionStub key={s.id} id={s.id} index={numberOf(s.id)} label={s.label} />
        ))}
      </main>
    </>
  );
}
