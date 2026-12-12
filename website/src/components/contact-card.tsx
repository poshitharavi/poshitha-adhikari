"use client";

import { siFacebook, siGithub, siInstagram, siWhatsapp, siX } from "simple-icons";
import { useState, useSyncExternalStore } from "react";
import { site } from "@/data/site";

const tick = (fn: () => void) => {
  const id = window.setInterval(fn, 15_000);
  return () => window.clearInterval(id);
};

/** The owner's local time, ticking (blank on the server, so the prerendered page never shows a stale time). */
function LocalTime({ timeZone }: { timeZone: string }) {
  const time = useSyncExternalStore(
    tick,
    () => new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" }).format(new Date()),
    () => "",
  );
  return <time>{time}</time>;
}

const digits = site.phone.replace(/[^\d+]/g, "");

/** A vCard for "Save contact": name, title, email, mobile, city and the profiles. */
function saveContact() {
  const [first, ...rest] = site.name.split(" ");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${rest.join(" ")};${first};;;`,
    `FN:${site.name}`,
    `TITLE:${site.role}`,
    `EMAIL;TYPE=INTERNET:${site.email}`,
    ...(digits ? [`TEL;TYPE=CELL:${digits}`] : []),
    `ADR;TYPE=WORK:;;;;;;${site.contact.place}`,
    `URL:${site.links.linkedin}`,
    `URL:${site.links.github}`,
    "END:VCARD",
  ];
  const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/vcard" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "Poshitha-Adhikari.vcf";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// LinkedIn has no Simple Icons mark (removed at LinkedIn's request): it shows "in" instead.
const socials = [
  { label: "LinkedIn", href: site.links.linkedin, path: null },
  { label: "GitHub", href: site.links.github, path: siGithub.path },
  { label: "Facebook", href: site.links.facebook, path: siFacebook.path },
  { label: "Instagram", href: site.links.instagram, path: siInstagram.path },
  { label: "X", href: site.links.x, path: siX.path },
].filter((s) => s.href);

/**
 * The contact card (owner's pick): a business card in the site's poster style that flips in 3D.
 * Front, on cream: the name in Anton under "Let's talk" in script, the role, the city and the
 * local time. Back, on black: email, mobile, WhatsApp (both only once `site.phone` is set), where
 * and the social profiles. It peeks once when it comes into view (needs an InView parent), flips on
 * a click or tap, and "Save contact" downloads a vCard. The hidden face is inert, so keyboard focus
 * never lands on it. Reduced motion: flips without the turn, no peek.
 */
export function ContactCard() {
  const [flipped, setFlipped] = useState(false);
  const c = site.contact;
  const [first, ...rest] = site.name.split(" ");

  return (
    <div className="flex flex-col gap-6">
      <div className="[perspective:1800px]">
        <div data-flipped={flipped ? "" : undefined} className="cc-card relative aspect-[4/5] w-full sm:aspect-[1.75/1]">
          {/* Front */}
          <button
            type="button"
            inert={flipped}
            onClick={() => setFlipped(true)}
            aria-label="Flip the card to see the contact details"
            className="cc-face absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl bg-paper p-6 text-left text-ink shadow-[0_40px_100px_rgba(0,0,0,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper sm:p-8 lg:p-10"
          >
            <span className="flex items-start justify-between gap-4">
              <span className="tech-label text-ink/60">{site.role}</span>
              <span className="flex size-10 items-center justify-center rounded-full border border-ink/30 font-display text-sm">PA</span>
            </span>
            <span className="flex flex-col">
              <span className="script-1 relative z-10 -mb-2 -rotate-3 text-ink/80 sm:-mb-4">{c.cardScript}</span>
              <span className="font-display text-[clamp(3rem,6.5vw,5.25rem)] leading-[0.9] uppercase">
                {first}
                <br />
                {rest.join(" ")}
              </span>
            </span>
            <span className="tech-label flex items-center justify-between gap-4 text-ink/60">
              <span>
                {c.place} · <LocalTime timeZone={c.timeZone} /> {c.zoneLabel}
              </span>
              <span className="inline-flex items-center gap-2 text-ink">
                Flip
                <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </span>
          </button>

          {/* Back */}
          <div
            inert={!flipped}
            className="cc-face cc-back absolute inset-0 flex flex-col justify-between gap-4 overflow-hidden rounded-3xl border border-paper/15 bg-ink-raised p-6 text-paper shadow-[0_40px_100px_rgba(0,0,0,0.6)] sm:p-8 lg:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="tech-label text-paper/50">Contact · {site.name}</p>
              <button
                type="button"
                onClick={() => setFlipped(false)}
                aria-label="Flip the card back"
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-paper/30 transition-colors hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-paper"
              >
                <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 8H3M7 4 3 8l4 4" />
                </svg>
              </button>
            </div>
            <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              <Line label="Email">
                <a href={`mailto:${site.email}`} className="break-all underline-offset-4 hover:underline">
                  {site.email}
                </a>
              </Line>
              {digits && (
                <Line label="Mobile">
                  <a href={`tel:${digits}`} className="underline-offset-4 hover:underline">
                    {site.phone}
                  </a>
                </Line>
              )}
              {digits && (
                <Line label="WhatsApp">
                  <a href={`https://wa.me/${digits.replace("+", "")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
                    <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="currentColor">
                      <path d={siWhatsapp.path} />
                    </svg>
                    Message on WhatsApp
                  </a>
                </Line>
              )}
              <Line label="Based in">
                {c.place} · <LocalTime timeZone={c.timeZone} /> {c.zoneLabel}
              </Line>
            </dl>
            <ul aria-label="Profiles" className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="flex size-10 items-center justify-center rounded-full border border-paper/40 transition-colors duration-300 hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
                  >
                    {s.path ? (
                      <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="currentColor">
                        <path d={s.path} />
                      </svg>
                    ) : (
                      <span aria-hidden className="text-sm font-bold">
                        in
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          aria-pressed={flipped}
          className="button-md inline-flex items-center gap-3 rounded-full border border-paper/40 px-6 py-3 text-paper transition-colors hover:border-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
        >
          {flipped ? "Show the front" : "Flip the card"}
        </button>
        <button
          type="button"
          onClick={saveContact}
          className="button-md inline-flex items-center gap-3 rounded-full bg-paper px-6 py-3 text-ink transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
        >
          <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 3v10M4 9l4 4 4-4" />
          </svg>
          Save contact
        </button>
      </div>
    </div>
  );
}

function Line({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="tech-label text-paper/50">{label}</dt>
      <dd className="body-lg text-paper">{children}</dd>
    </div>
  );
}
