import Link from "next/link";

type Props = {
  /** No href renders the pill visibly disabled, so there are never dead links. */
  href?: string | null;
  className?: string;
  children: string;
};

/**
 * Pill with a copper dot, for dark surfaces (after Lusion's "See all projects"). Hover or focus:
 * the dot swells into a circle that fills the pill (its outline clips it), running from copper to
 * cream; the label turns dark and slides into the dot's place, and an arrow comes in. Leaving
 * plays it back. Motion in globals.css (`.dot-button`); transform only, reduced motion keeps
 * just the colour change.
 */
export function DotButton({ href, className = "", children }: Props) {
  const base = `caps relative isolate inline-flex h-12 items-center overflow-hidden rounded-full border border-cream/70 pr-6 pl-11 whitespace-nowrap text-cream ${className}`;
  const dot = <span aria-hidden className="absolute top-1/2 left-6 size-2 -translate-1/2 rounded-full bg-copper" />;

  if (!href) {
    return (
      <span aria-disabled="true" className={`${base} cursor-not-allowed opacity-50`}>
        {dot}
        {children}
      </span>
    );
  }

  return (
    <Link
      href={href}
      className={`dot-button group ${base} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream active:scale-98`}
    >
      {dot}
      <span aria-hidden className="dot-button-fill" />
      <span className="dot-button-label">{children}</span>
      <svg
        aria-hidden
        viewBox="0 0 32 32"
        className="dot-button-arrow absolute right-5 size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 16h22M19 8l8 8-8 8" />
      </svg>
    </Link>
  );
}
