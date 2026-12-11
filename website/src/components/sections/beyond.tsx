import { beyond } from "@/data/beyond";
import { AfkDeck } from "../afk-deck";
import { AfkIcons } from "../afk-icons";
import { InView } from "../in-view";

/**
 * Beyond the code, "Off the desk / AFK": who Poshitha is away from the keyboard. The hobby icons
 * flick one after another above the heading (after landonorris.com's personal projects heading,
 * owner's screen recording), and the hobbies sit in a deck of photo cards that fans open (AfkDeck).
 * Inside the Projects sheet like Experience and Skills. Copy in `data/beyond.ts` (DRAFT,
 * placeholder photos).
 */
export function Beyond({ index }: { index: number }) {
  return (
    <section id="beyond" aria-labelledby="beyond-heading" className="relative mx-auto max-w-7xl scroll-mt-24 pt-32 lg:pt-48">
      <InView className="grid gap-8 border-b border-dashed border-paper/20 pb-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:pb-16">
        <div data-rise data-blur className="flex flex-col gap-4">
          <p className="eyebrow text-paper/60">{String(index).padStart(2, "0")} · Beyond the code</p>
          <AfkIcons icons={beyond.hobbies.map((h) => h.icon)} className="size-10 text-paper lg:size-12" />
          <h2 id="beyond-heading" className="flex flex-col">
            <span className="script-1 relative z-10 -mb-3 -rotate-3 text-paper/80 lg:-mb-6">{beyond.script}</span>
            <span className="display-poster text-paper">
              <abbr title="Away from keyboard" className="no-underline">
                {beyond.heading}
              </abbr>
            </span>
          </h2>
        </div>
        <p data-rise data-blur className="body-lg max-w-md text-pretty text-paper/70 [--rise-delay:120ms] lg:pb-3 lg:text-right">
          {beyond.intro}
        </p>
      </InView>
      <InView>
        <AfkDeck items={beyond.hobbies} hint={beyond.hint} />
      </InView>
    </section>
  );
}
