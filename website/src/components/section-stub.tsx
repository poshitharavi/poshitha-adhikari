/**
 * Placeholder for a section that is not built yet, so navigation links have a real target.
 * Sits on the same near black as Work, so the page stays dark after the film.
 * Replace each one with the real section (see docs/sections.md).
 */
export function SectionStub({ id, index, label }: { id: string; index: number; label: string }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="flex min-h-[70svh] scroll-mt-24 flex-col items-center justify-center gap-4 border-t border-paper/10 bg-ink px-4 py-24 text-center"
    >
      <p className="eyebrow text-paper/60">{String(index).padStart(2, "0")}</p>
      <h2 id={`${id}-heading`} className="display-2 text-paper">
        {label}
      </h2>
      <p className="body text-paper/60">Coming next on the build list.</p>
    </section>
  );
}
