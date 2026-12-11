import { Fragment } from "react";
import { site } from "@/data/site";
import { InView } from "../in-view";
import { projectIndex, usesTech } from "@/data/projects";
import type { Tech } from "@/lib/tech";
import { TransitionLink } from "../page-transition";
import { TechLogo } from "../ui/tech-logo";
import { Display, Eyebrow, Script } from "../ui/typography";

/**
 * About: printed straight on the wall over the story's typing loop, no panel, laid out after
 * romancaseres.cloud's about. Desktop: heading, a lead paragraph and smaller supporting ones on
 * the left; on the right the stack by group, laid out like a full stack system: client side
 * (Frontend, Mobile) left, server side (Backend, Data) right, then Web3 and Cloud and tools,
 * each tool a logo and a mono label lighting up in turn, with how many projects used it; a tool
 * that was used links to the Projects page filtered to it. The middle is kept clear for the person.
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
        <div className="flex flex-col gap-12 rounded-t-3xl bg-paper px-4 pt-12 pb-24 lg:contents">
          <div
            data-rise
            className="flex flex-col gap-4 [--rise-delay:120ms] lg:col-start-1 lg:row-start-2 lg:self-start lg:border-t lg:border-ink/20 lg:pt-6"
          >
            <p className="body-lg text-pretty text-ink">{marked(about.lead, 0)}</p>
            {about.paragraphs.map((parts, i) => (
              <p key={i} className="body-sm text-pretty text-ink/70">
                {parts.map((part, j) =>
                  typeof part === "string" ? (
                    <Fragment key={j}>{marked(part, marksBefore(i, j))}</Fragment>
                  ) : (
                    <a
                      key={part.href}
                      href={part.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 transition-colors duration-300 ease-(--ease-out-expo) hover:decoration-ink"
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
            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 [@media(min-width:64rem)_and_(max-height:50rem)]:gap-y-4">
              {about.skills.map((g, i) => {
                const sequence = about.skills.slice(0, i).reduce((n, p) => n + p.items.length, 0);
                return (
                  <div key={g.group} className="flex flex-col gap-2">
                    <dt className="border-b border-dashed border-ink/30 pb-1.5 font-display text-2xl leading-none text-ink uppercase">{g.group}</dt>
                    <dd>
                      <ul className="grid grid-cols-1">
                        {g.items.map((name, j) => (
                          <StackItem key={name} name={name} seq={sequence + j} />
                        ))}
                      </ul>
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

/** How many of the projects (the Projects page) used each tool. */
const used = (tech: string) => projectIndex.entries.filter((p) => usesTech(p.stack, tech)).length;

/**
 * One tool: logo, name and, when projects used it, their number; then it links to the Projects
 * page filtered to that tool. Hover: the row tints and an arrow slides in.
 */
function StackItem({ name, seq }: { name: Tech; seq: number }) {
  const count = used(name);
  const inner = (
    <>
      <TechLogo name={name} surface="light" className="size-4" />
      <span className="tech-label whitespace-nowrap text-ink/80">{name}</span>
      {count > 0 && (
        <span className="tech-label text-ink/45 tabular-nums" aria-label={`, ${count} ${count === 1 ? "project" : "projects"}`}>
          {String(count).padStart(2, "0")}
        </span>
      )}
    </>
  );
  return (
    <li data-seq="" style={{ "--seq": seq } as React.CSSProperties}>
      {count > 0 ? (
        <TransitionLink
          href={`/projects?tech=${encodeURIComponent(name)}`}
          title={`See the projects built with ${name}`}
          className="group -mx-2 flex items-center gap-2.5 rounded-md px-2 py-[3px] [@media(min-width:64rem)_and_(max-height:50rem)]:py-px transition-colors duration-300 ease-(--ease-out-expo) hover:bg-ink/8 focus-visible:outline-2 focus-visible:outline-ink"
        >
          {inner}
          <svg aria-hidden viewBox="0 0 16 16" className="ml-auto size-3 -translate-x-1 text-ink opacity-0 transition duration-300 ease-(--ease-out-expo) group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </TransitionLink>
      ) : (
        <span className="-mx-2 flex items-center gap-2.5 px-2 py-[3px] [@media(min-width:64rem)_and_(max-height:50rem)]:py-px">{inner}</span>
      )}
    </li>
  );
}

const MARK = /(\*[^*]+\*)/;
const marks = (text: string) => text.split(MARK).filter((t) => t.startsWith("*")).length;

/** How many marked phrases come before part `j` of paragraph `i` (the lead first), for the stagger. */
function marksBefore(i: number, j: number) {
  const { about } = site;
  const before: readonly unknown[] = [...about.paragraphs.slice(0, i).flat(), ...about.paragraphs[i].slice(0, j)];
  return before.reduce<number>((n, part) => n + (typeof part === "string" ? marks(part) : 0), marks(about.lead));
}

/**
 * Text with its *starred* phrases set in an ink marker (`.about-mark`, globals.css): they sweep in
 * one after another, in reading order (`--mark`), once About is in view.
 */
function marked(text: string, first: number) {
  let n = first;
  return text.split(MARK).map((part, i) =>
    part.startsWith("*") ? (
      <mark key={i} className="about-mark" style={{ "--mark": n++ } as React.CSSProperties}>
        {part.slice(1, -1)}
      </mark>
    ) : (
      part
    ),
  );
}
