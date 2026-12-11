import { skills } from "@/data/skills";
import { InView } from "../in-view";
import { SkillWall } from "../skill-wall";

/**
 * Skills ("More than code" in script over "Skills"): what Poshitha brings beyond programming as a wall of skill words
 * that light up as they scroll in; each opens a card with real examples (SkillWall). The tools are
 * in About, so this is about the person. Inside the Projects sheet like Experience, so the black
 * and the liquid trail run on. Copy in `data/skills.ts` (DRAFT).
 */
export function Skills({ index }: { index: number }) {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative mx-auto max-w-7xl scroll-mt-24 pt-32 lg:pt-48">
      <InView className="grid gap-8 border-b border-dashed border-paper/20 pb-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:pb-16">
        <div data-rise data-blur className="flex flex-col gap-4">
          <p className="eyebrow text-paper/60">{String(index).padStart(2, "0")} · Skills</p>
          <h2 id="skills-heading" className="flex flex-col">
            <span className="script-1 relative z-10 -mb-3 -rotate-3 text-paper/80 lg:-mb-6">{skills.script}</span>
            <span className="display-poster text-paper">{skills.heading}</span>
          </h2>
        </div>
        <p data-rise data-blur className="body-lg max-w-md text-pretty text-paper/70 [--rise-delay:120ms] lg:pb-3 lg:text-right">
          {skills.intro}
        </p>
      </InView>
      <SkillWall items={skills.list} hint={skills.hint} />
    </section>
  );
}
