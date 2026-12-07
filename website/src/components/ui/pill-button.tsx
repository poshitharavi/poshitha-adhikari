import { Plus } from "./plus";

type Props = {
  /** No href renders the pill visibly disabled, so there are never dead links. */
  href?: string | null;
  /** File name to save as. Makes the link download instead of navigate. */
  download?: string;
  /** Opens in a new tab (external sites). */
  external?: boolean;
  /** `dark` on light surfaces (default), `light` on dark ones. */
  tone?: "dark" | "light";
  className?: string;
  children: string;
};

const tones = {
  dark: "border-ink/70 text-ink hover:border-ink focus-visible:outline-ink",
  light: "border-cream/70 text-cream hover:border-cream focus-visible:outline-cream",
};

/**
 * Pill action: outlined hairline pill (GSAP style), uppercase label and "+" (Lusion style).
 * Hover: the label rolls up and a copy rolls in from below, the "+" turns a quarter.
 * Transform only; reduced motion keeps just the opacity change.
 */
export function PillButton({ href, download, external = false, tone = "dark", className = "", children }: Props) {
  const base = `caps inline-flex items-center gap-3 rounded-full border px-4 py-3 whitespace-nowrap sm:px-6 ${tones[tone]}`;

  if (!href) {
    return (
      <span aria-disabled="true" className={`${base} cursor-not-allowed opacity-50 ${className}`}>
        <Plus />
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`group ${base} transition duration-300 ease-out-expo focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-98 ${className}`}
    >
      <Plus className="transition-transform duration-500 ease-out-expo group-hover:rotate-90 motion-reduce:transition-none" />
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full motion-reduce:transition-none">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-y-0 motion-reduce:transition-none"
        >
          {children}
        </span>
      </span>
    </a>
  );
}
