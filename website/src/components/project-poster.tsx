import Image from "next/image";
import type { PosterTone, Project } from "@/data/work";
import { PillButton } from "./ui/pill-button";

/** Colours per poster tone. Copper stays on light posters only (contrast). */
const tones: Record<
  PosterTone,
  { card: string; title: string; script: string; meta: string; body: string; value: string; pill: "dark" | "light" }
> = {
  ink: {
    card: "bg-ink",
    title: "text-cream",
    script: "text-sand",
    meta: "text-sand",
    body: "text-cream/80",
    value: "text-cream",
    pill: "light",
  },
  espresso: {
    card: "bg-espresso",
    title: "text-cream",
    script: "text-sand",
    meta: "text-sand",
    body: "text-cream/80",
    value: "text-cream",
    pill: "light",
  },
  cream: {
    card: "border border-bark/20 bg-cream",
    title: "text-espresso",
    script: "text-copper",
    meta: "text-bark",
    body: "text-bark",
    value: "text-espresso",
    pill: "dark",
  },
  sand: {
    card: "bg-sand",
    title: "text-espresso",
    script: "text-copper",
    meta: "text-bark",
    body: "text-espresso",
    value: "text-espresso",
    pill: "dark",
  },
};

/** A word this long no longer fits a 390px phone at 48px, so the title steps down to 36px there. */
const LONG_WORD = 13;

/**
 * One Work poster, in the "Building my own legacy" poster style: script genre word over a giant
 * Anton title, the product screen overlapping the title's last line (title behind, product in
 * front, like the hero), and the facts a recruiter scans at the bottom. Fills its sticky slot
 * (`.poster-slot`, globals.css); `.poster` and `.poster-shade` drive the recede while covered.
 */
export function ProjectPoster({ project, index, count }: { project: Project; index: number; count: number }) {
  const t = tones[project.tone];
  const phone = project.image.height > project.image.width;
  const long = project.title.some((line) => line.length > LONG_WORD);
  const number = String(index + 1).padStart(2, "0");
  const headingId = `${project.slug}-title`;

  return (
    <article
      aria-labelledby={headingId}
      className={`poster relative flex h-full flex-col overflow-hidden rounded-3xl p-4 sm:p-8 lg:px-10 lg:py-8 ${t.card}`}
    >
      {/* Number, year and status. */}
      <div className={`eyebrow flex items-center justify-between gap-4 ${t.meta}`}>
        <p>
          {number} / {String(count).padStart(2, "0")} · {project.year}
        </p>
        <p className="inline-flex items-center gap-2">
          <span aria-hidden className="size-2 rounded-full bg-current" />
          {project.status}
        </p>
      </div>

      {/* Script over title, the screen pulled up over the title's last line. */}
      <div className="flex min-h-0 flex-1 flex-col items-center pt-4 lg:pt-2">
        <p className={`script-2 relative z-10 -mb-3 -rotate-3 lg:-mb-6 ${t.script}`}>{project.script}</p>
        <h3
          id={headingId}
          className={`display-poster relative text-center ${long ? "max-sm:[font-size:var(--text-4xl)]" : ""} ${t.title}`}
        >
          <span className="sr-only">{project.name}</span>
          <span aria-hidden>
            {project.title.map((line, i) => (
              <span key={line} className="block">
                {line}
                {i < project.title.length - 1 ? " " : null}
              </span>
            ))}
          </span>
        </h3>
        {/* Landscape screens fit inside the space left (contained). On portrait screens a desktop
            shot would leave a gap below it, so it fills the space with a top left crop instead.
            Phone shots always stay whole. Short screens: see .poster-shot in globals.css. */}
        <div className="poster-shot relative z-10 -mt-2 min-h-0 w-full flex-1 sm:-mt-3 lg:-mt-6">
          <Image
            src={project.image.src}
            width={project.image.width}
            height={project.image.height}
            alt={project.image.alt}
            sizes={phone ? "(min-width: 1024px) 20vw, 60vw" : "(min-width: 1024px) 60vw, 150vw"}
            className={`absolute inset-x-0 top-0 mx-auto shadow-2xl shadow-ink/40 ${
              phone
                ? "h-auto max-h-full w-auto max-w-full rounded-3xl ring-4 ring-ink"
                : "bottom-0 size-full rounded-xl object-cover object-top-left landscape:bottom-auto landscape:h-auto landscape:max-h-full landscape:w-auto landscape:max-w-full"
            }`}
          />
        </div>
      </div>

      {/* What a recruiter scans: summary, role, stack, link. */}
      <div className="grid gap-3 pt-4 sm:gap-4 sm:pt-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] lg:items-end lg:gap-8">
        <p className={`body-sm text-pretty sm:body xl:body-lg ${t.body}`}>{project.summary}</p>
        <dl className="grid grid-cols-2 gap-x-6 lg:gap-x-8">
          <div className="flex flex-col gap-1">
            <dt className={`eyebrow ${t.meta}`}>Role</dt>
            <dd className={`label ${t.value}`}>{project.role}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className={`eyebrow ${t.meta}`}>Stack</dt>
            <dd className={`label ${t.value}`}>{project.stack.join(" · ")}</dd>
          </div>
        </dl>
        {project.link ? (
          <div className="lg:justify-self-end">
            <PillButton href={project.link.href} external tone={t.pill}>
              {project.link.label}
            </PillButton>
          </div>
        ) : null}
      </div>

      {/* Dims the poster while the next one covers it (globals.css, poster stack). */}
      <div aria-hidden className="poster-shade pointer-events-none absolute inset-0 z-20 bg-ink opacity-0" />
    </article>
  );
}
