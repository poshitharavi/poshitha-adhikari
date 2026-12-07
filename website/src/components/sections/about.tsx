import { site } from "@/data/site";
import { InView } from "../in-view";
import { Display, Eyebrow, Script, Text } from "../ui/typography";

/**
 * About: printed straight on the wall over the story's typing loop, no panel.
 * Desktop: heading and quick facts on the left, the story on the right, the middle kept clear
 * for the person. Phones: only the heading sits on the wall (above the person); the facts and
 * story follow on a cream sheet that slides up over the picture, so text never covers him.
 * Copy in `site.about`.
 */
export function About({ index }: { index: number }) {
  const { about } = site;
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="about-cover relative z-10 flex min-h-svh flex-col pt-24 lg:items-center lg:px-12 lg:py-24"
    >
      <InView className="mx-auto grid w-full max-w-7xl lg:grid-cols-[1fr_minmax(14rem,24vw)_1fr] lg:gap-x-8 lg:gap-y-8">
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
        <div className="flex flex-col gap-8 rounded-t-3xl bg-cream px-4 pt-12 pb-24 lg:contents">
          <dl
            data-rise
            className="grid grid-cols-2 gap-x-6 gap-y-4 lg:col-start-1 lg:row-start-2 lg:self-start lg:border-t lg:border-bark/20 lg:pt-6"
          >
            {about.facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1">
                <dt className="eyebrow text-clay">{f.label}</dt>
                <dd className="label text-espresso">{f.value}</dd>
              </div>
            ))}
          </dl>

          <Text
            data-rise
            className="text-espresso [--rise-delay:120ms] lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:self-center lg:body-lg"
          >
            {about.story.map((part) =>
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
          </Text>
        </div>
      </InView>
    </section>
  );
}
