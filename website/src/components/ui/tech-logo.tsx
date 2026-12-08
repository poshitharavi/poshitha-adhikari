import { logoColor, techMark, type Tech } from "@/lib/tech";

/**
 * A technology's logo from Simple Icons, or a lettered tile when there is none (lib/tech.ts).
 * `surface` keeps it readable: the brand colour unless it would vanish there. Decorative: the
 * name always sits next to it as text.
 */
export function TechLogo({
  name,
  surface,
  className = "",
}: {
  name: Tech;
  surface: "dark" | "light";
  className?: string;
}) {
  const mark = techMark(name);
  const tile = surface === "dark" ? "var(--color-cream)" : "var(--color-ink)";

  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
      {"icon" in mark ? (
        <path d={mark.icon.path} fill={logoColor(mark.icon.hex, surface)} />
      ) : (
        <>
          <rect
            x="0.75"
            y="0.75"
            width="22.5"
            height="22.5"
            rx="5"
            fill="none"
            stroke={tile}
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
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
  );
}
