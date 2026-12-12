import { site } from "@/data/site";
import { ContactCard } from "../contact-card";
import { InView } from "../in-view";

/**
 * Contact: a business card that flips to every way of reaching Poshitha (ContactCard, the owner's
 * pick), with "Save contact" for a phone's address book; beside it, the main links as rows with
 * Experience's white marker sweep. Inside the Projects sheet like the sections before it; the
 * footer follows. Copy in `site.contact`.
 */
export function Contact({ index }: { index: number }) {
  const c = site.contact;
  const rows = [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "LinkedIn", value: "in/raviposhitha", href: site.links.linkedin, external: true },
    { label: "GitHub", value: "poshitharavi", href: site.links.github, external: true },
    { label: "Résumé", value: site.cv.label, href: site.cv.href, download: site.cv.fileName },
  ];

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative mx-auto max-w-7xl scroll-mt-24 pt-32 lg:pt-48">
      <InView className="grid gap-8 border-b border-dashed border-paper/20 pb-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:pb-16">
        <div data-rise data-blur className="flex flex-col gap-4">
          <p className="eyebrow text-paper/60">{String(index).padStart(2, "0")} · Contact</p>
          <h2 id="contact-heading" className="flex flex-col">
            <span className="script-1 relative z-10 -mb-3 -rotate-3 text-paper/80 lg:-mb-6">{c.script}</span>
            <span className="display-poster text-paper">{c.heading}</span>
          </h2>
        </div>
        <p data-rise data-blur className="body-lg max-w-md text-pretty text-paper/70 [--rise-delay:120ms] lg:pb-3 lg:text-right">
          {c.intro}
        </p>
      </InView>

      <InView className="grid gap-12 pt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-16 lg:pt-16">
        <div data-rise>
          <ContactCard />
        </div>
        <ul data-rise className="border-b border-paper/15 [--rise-delay:150ms]">
          {rows.map((r) => (
            <li key={r.label} className="border-t border-paper/15">
              <a
                href={r.href}
                {...(r.external ? { target: "_blank", rel: "noreferrer" } : {})}
                {...(r.download ? { download: r.download } : {})}
                className="xp-row group flex items-center justify-between gap-4 px-4 py-5 text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
              >
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="tech-label text-paper/50 transition-colors duration-300 group-hover:text-ink/60 group-focus-visible:text-ink/60">
                    {r.label}
                  </span>
                  <span className="truncate font-display text-2xl leading-none uppercase transition-colors duration-300 group-hover:text-ink group-focus-visible:text-ink lg:text-3xl">
                    {r.value}
                  </span>
                </span>
                <svg
                  aria-hidden
                  viewBox="0 0 16 16"
                  className="size-5 shrink-0 -rotate-45 text-paper/50 transition duration-500 ease-out-expo group-hover:rotate-0 group-hover:text-ink"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={r.download ? "M8 3v10M4 9l4 4 4-4" : "M3 8h10M9 4l4 4-4 4"} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </InView>
    </section>
  );
}
