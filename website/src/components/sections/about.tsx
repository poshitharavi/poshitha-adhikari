import { site } from "@/data/site";
import { InView } from "../in-view";
import { TechList } from "../ui/tech-list";
import { Display, Eyebrow, Script } from "../ui/typography";

/**
 * About: printed straight on the wall over the story's typing loop, no panel, laid out after
 * romancaseres.cloud's about. Desktop: heading, a lead paragraph and smaller supporting ones on
 * the left; on the right the stack by group, laid out like a full stack system: client side
 * (Frontend, Mobile) left, server side (Backend, Data) right, the last group across the bottom,
 * each tool a logo and a mono label lighting up in turn; the middle kept clear for the person.
 * Phones: only the heading sits on the wall (above the person); the text and the stack follow on
 * a cream sheet that slides up over the picture, so text never covers them.
 * Copy in `site.about`. Work then covers this section as a layer (the cover, globals.css).
 */
export function About({ index }: { index: number }) {
  const { about } = site;
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="about-cover relative z-10 flex min-h-svh flex-col pt-24 lg:items-center lg:px-12 lg:py-24 [@media(min-width:64rem)_and_(max-height:50rem)]:py-12"
    >
      <InView className="mx-auto grid w-full max-w-[96rem] lg:grid-cols-[1fr_minmax(14rem,24vw)_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:gap-y-8">
        <div
          data-rise
          className="flex min-h-[70svh] flex-col gap-4 px-4 lg:col-start-1 lg:row-start-1 lg:min-h-0 lg:justify-end lg:px-0"
        >
          <Eyebrow>{String(index).padStart(2, "0")} · About</Eyebrow>
          <h2 id="about-heading" className="flex flex-col">
            <Script level={2} className="relative z-10 -mb-2 -rotate-3 lg:-mb-4">
              {about.script}
            </Script>{" "}
            <Display as="span" className="block text-balance">
              {about.heading}
            </Display>
          </h2>
        </div>

        {/* Phones: a cream sheet. Desktop: dissolves, its children join the grid. */}
        <div className="flex flex-col gap-12 rounded-t-3xl bg-cream px-4 pt-12 pb-24 lg:contents">
          <div
            data-rise
            className="flex flex-col gap-4 [--rise-delay:120ms] lg:col-start-1 lg:row-start-2 lg:self-start lg:border-t lg:border-bark/20 lg:pt-6"
          >
            <p className="body-lg text-pretty text-espresso">{about.lead}</p>
            {about.paragraphs.map((parts, i) => (
              <p key={i} className="body-sm text-pretty text-bark">
                {parts.map((part) =>
                  typeof part === "string" ? (
                    part
                  ) : (
                    <a
                      key={part.href}
                      href={part.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-copper underline decoration-copper/40 underline-offset-4 transition-colors duration-300 ease-(--ease-out-expo) hover:decoration-copper"
                    >
                      {part.text}
                    </a>
                  ),
                )}
              </p>
            ))}
          </div>

          <div
            data-rise
            className="[--rise-delay:240ms] lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:self-center"
          >
            <h3 className="sr-only">Stack</h3>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-10">
              {about.skills.map((g, i) => {
                const last = i === about.skills.length - 1;
                const sequence = about.skills.slice(0, i).reduce((n, p) => n + p.items.length, 0);
                return (
                  <div key={g.group} className={`flex flex-col gap-4 ${last ? "col-span-2" : ""}`}>
                    <dt className="display-4 border-b border-dashed border-bark/30 pb-3 text-espresso">{g.group}</dt>
                    <dd>
                      <TechList items={g.items} surface="light" size="lg" columns={last ? 4 : 1} sequence={sequence} />
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </InView>
    </section>
  );
}
