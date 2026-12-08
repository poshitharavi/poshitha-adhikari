import { siFacebook, siGithub, siInstagram, siX } from "simple-icons";
import { contactHref, site } from "@/data/site";
import { FooterObjects } from "./footer-objects";
import { InView } from "./in-view";

/**
 * The site footer, after yourcreative.com.au's: a panel with rounded top corners,
 * running from black at the top into a rich blue (globals.css, footer panel). Email, CV and Connect side by side, then
 * a "Say hello" button that opens an email; the sections and the copyright line below; and the name
 * as a pale wordmark across the full width that rises in when it comes into view, with clay
 * objects drifting through it (FooterObjects). In the root
 * layout, so every page ends with it. Content in `site.footer`.
 */
export function SiteFooter() {
  const { footer, links } = site;
  // LinkedIn has no Simple Icons mark (removed at LinkedIn's request): it shows "in" instead.
  const socials = [
    { label: "LinkedIn", href: links.linkedin, path: null },
    { label: "GitHub", href: links.github, path: siGithub.path },
    { label: "Facebook", href: links.facebook, path: siFacebook.path },
    { label: "Instagram", href: links.instagram, path: siInstagram.path },
    { label: "X", href: links.x, path: siX.path },
  ];
  const [first, ...rest] = site.name.split(" ");
  const last = rest.join(" ");
  return (
    <footer className="footer-panel relative z-10 -mt-6 overflow-hidden text-paper">
      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 pt-16 pb-12 lg:grid-cols-8 lg:gap-x-8 lg:gap-y-0 lg:px-12 lg:pt-20 lg:pb-16">
        <ul className="body grid grid-cols-2 gap-8 lg:col-span-5 lg:flex lg:flex-row lg:flex-wrap lg:gap-x-16">
          {site.email ? (
            <li className="col-span-2 flex flex-col gap-1">
              <strong className="font-semibold">Email</strong>
              <a href={contactHref ?? undefined} className="break-all text-paper underline-offset-4 hover:text-paper hover:underline">
                {site.email}
              </a>
            </li>
          ) : null}
          <li className="flex flex-col gap-1">
            <strong className="font-semibold">Résumé</strong>
            <a href={site.cv.href} download={site.cv.fileName} className="text-paper underline-offset-4 hover:text-paper hover:underline">
              {site.cv.label}
            </a>
          </li>
          <li className="col-span-2 flex flex-col gap-3">
            <strong className="font-semibold">Connect</strong>
            <div className="flex flex-wrap gap-2">
              {socials
                .filter((social) => social.href)
                .map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="flex size-10 items-center justify-center rounded-full border border-paper/60 transition-colors duration-300 ease-out-expo hover:bg-paper hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
                  >
                    {social.path ? (
                      <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="currentColor">
                        <path d={social.path} />
                      </svg>
                    ) : (
                      <span aria-hidden className="text-sm font-bold">
                        in
                      </span>
                    )}
                  </a>
                ))}
            </div>
          </li>
        </ul>

        <div className="flex min-w-0 flex-col gap-6 lg:col-span-3">
          {contactHref ? (
            <a
              href={contactHref}
              className="group button-md inline-flex w-fit items-center gap-3 rounded-full bg-paper px-7 py-4 text-ink transition-colors duration-300 ease-out-expo hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
            >
              {footer.cta.label}
              <span aria-hidden className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                →
              </span>
            </a>
          ) : null}
        </div>

        <nav aria-label="Sections" className="border-t border-paper/15 pt-8 lg:col-span-5 lg:mt-6">
          <ul className="caps grid grid-cols-2 gap-x-6 gap-y-3 text-paper/90 sm:flex sm:flex-wrap sm:gap-y-2">
            {site.sections.map((s) => (
              <li key={s.id}>
                <a href={`/#${s.id}`} className="underline-offset-4 hover:text-paper hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="body-sm text-paper/90 lg:col-span-3 lg:mt-6 lg:border-t lg:border-paper/15 lg:pt-8">
          © {footer.year} {site.name}
        </p>
      </div>

      <InView className="relative px-4 pb-4 lg:px-8 lg:pb-6">
        <div className="footer-wordmark">
          {/* After yourcreative.com.au's: the full name in plain mixed case, one line across the
              width; two lines on phones so it keeps its size. */}
          {/* Sizes measured so the letters fill the width at their natural shape (Montserrat 600). */}
          <svg viewBox="0 0 1000 392" aria-hidden data-wordmark="phone" className="block h-auto w-full sm:hidden">
            <text className="font-sans" fill="currentColor" fontWeight="600" fontSize="235" letterSpacing="-9">
              <tspan x="0" y="176">
                {first}
              </tspan>
              <tspan x="0" y="384">
                {last}
              </tspan>
            </text>
          </svg>
          <svg viewBox="0 0 1000 90" aria-hidden data-wordmark="wide" className="hidden h-auto w-full sm:block">
            <text x="0" y="84" textLength="1000" lengthAdjust="spacingAndGlyphs" className="font-sans" fill="currentColor" fontWeight="600" fontSize="116.5" letterSpacing="-4">
              {site.name}
            </text>
          </svg>
        </div>
        <FooterObjects lines={{ phone: [first, last], wide: [site.name] }} />
      </InView>
    </footer>
  );
}
