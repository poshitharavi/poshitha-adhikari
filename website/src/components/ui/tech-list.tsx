import { logoColor, techMark, type Tech } from "@/lib/tech";

/**
 * A wrapping row of technologies, each a brand logo and a mono label (after the skills list on
 * romancaseres.cloud). `surface` picks readable colours: logos keep their brand colour unless it
 * would vanish there (lib/tech.ts). Logos are decorative; the labels carry the names.
 */
export function TechList({
  items,
  surface,
  size = "md",
  className = "",
}: {
  items: readonly Tech[];
  surface: "dark" | "light";
  /** `sm` for cards (16px logos), `md` elsewhere (20px). */
  size?: "sm" | "md";
  className?: string;
}) {
  const box = size === "sm" ? "size-4" : "size-5";
  const label = surface === "dark" ? "text-cream/80" : "text-bark";
  const tile = surface === "dark" ? "var(--color-cream)" : "var(--color-ink)";

  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-3 ${className}`}>
      {items.map((name) => {
        const mark = techMark(name);
        return (
          <li key={name} className="inline-flex items-center gap-2">
            <svg aria-hidden viewBox="0 0 24 24" className={`${box} shrink-0`}>
              {"icon" in mark ? (
                <path d={mark.icon.path} fill={logoColor(mark.icon.hex, surface)} />
              ) : (
                <>
                  <rect x="0.75" y="0.75" width="22.5" height="22.5" rx="5" fill="none" stroke={tile} strokeOpacity="0.6" strokeWidth="1.5" />
                  <text
                    x="12"
                    y="15.5"
                    textAnchor="middle"
                    fontFamily="var(--font-mono)"
                    fontSize={mark.letters.length > 2 ? 8 : 10}
                    fontWeight="700"
                    fill={tile}
                  >
                    {mark.letters}
                  </text>
                </>
              )}
            </svg>
            <span className={`tech-label ${label}`}>{name}</span>
          </li>
        );
      })}
    </ul>
  );
}
