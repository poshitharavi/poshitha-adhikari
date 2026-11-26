import { Display, Eyebrow, Text } from "./ui/typography";

/**
 * Placeholder for a section that is not built yet, so navigation links have a real target.
 * Replace each one with the real section (see docs/sections.md).
 */
export function SectionStub({
  id,
  index,
  label,
  glass = false,
}: {
  id: string;
  index: number;
  label: string;
  /** Frosted panel with no fill colour, for sections over the story background (About). */
  glass?: boolean;
}) {
  const content = (
    <>
      <Eyebrow>{String(index).padStart(2, "0")}</Eyebrow>
      <Display id={`${id}-heading`} level={2}>
        {label}
      </Display>
      <Text className={glass ? "text-bark" : "text-clay"}>Coming next on the build list.</Text>
    </>
  );

  if (glass) {
    return (
      <section
        id={id}
        aria-labelledby={`${id}-heading`}
        className="relative z-10 flex min-h-svh items-center justify-center px-4 py-24"
      >
        <div className="flex w-full max-w-3xl flex-col items-center gap-4 rounded-3xl border border-white/40 bg-white/15 px-6 py-16 text-center backdrop-blur-xl lg:px-12 lg:py-24">
          {content}
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="flex min-h-[70svh] scroll-mt-24 flex-col items-center justify-center gap-4 border-t border-bark/15 px-4 py-24 text-center"
    >
      {content}
    </section>
  );
}
