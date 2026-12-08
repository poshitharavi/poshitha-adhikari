import Image from "next/image";
import type { Shot } from "@/data/work";

/**
 * One project picture: a framed screen (rounded, hairline border; phones get a thicker bezel), or
 * a bare cut out scene that floats on black. `notes` are pinned on top as labels with a copper
 * line; they repeat what the alt text says, so screen readers skip them.
 */
export function ShotImage({
  shot,
  sizes,
  preload = false,
  className = "",
}: {
  shot: Shot;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  const phone = shot.height > shot.width;
  const frame = shot.bare ? "" : `border border-paper/10 ${phone ? "rounded-3xl ring-4 ring-ink-raised" : "rounded-xl"}`;
  return (
    <div className="relative">
      <Image
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        preload={preload}
        loading={preload ? undefined : "eager"}
        sizes={sizes}
        className={`${frame} ${className}`.trim()}
      />
      {shot.notes?.map((note) => (
        <span
          key={note.text}
          aria-hidden
          className="label absolute flex -translate-y-1/2 items-center gap-2 whitespace-nowrap text-paper max-lg:text-[10px] lg:gap-3"
          style={{ left: `${note.x * 100}%`, top: `${note.y * 100}%` }}
        >
          <span className="h-px w-3 bg-copper lg:w-10" />
          {note.text}
        </span>
      ))}
    </div>
  );
}
