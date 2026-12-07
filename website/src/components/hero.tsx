import { getImageProps } from "next/image";
import { site } from "@/data/site";
import { Greeter } from "./greeter";

const alt =
  "A figure in a cap and hoodie sits on a chair against a pale wall, head bowed, a closed laptop on his lap";

/**
 * The story's first frame as a sharp photo: a wide crop in landscape, a tall crop in portrait,
 * matching the scroll frames exactly so the hand over is seamless. Only the matching file downloads.
 */
export function StoryStart() {
  const common = { alt, sizes: "100vw", fetchPriority: "high" as const, loading: "eager" as const };

  const {
    props: { srcSet: landscape },
  } = getImageProps({
    ...common,
    src: "/images/story-start-desktop.jpg",
    width: 2731,
    height: 1536,
    quality: 80,
  });

  const {
    props: { srcSet: portrait, ...rest },
  } = getImageProps({
    ...common,
    src: "/images/story-start-mobile.jpg",
    width: 866,
    height: 1536,
    quality: 80,
  });

  return (
    <picture>
      <source media="(orientation: landscape)" srcSet={landscape} />
      <source srcSet={portrait} />
      <img {...rest} alt={alt} className="absolute inset-0 size-full object-cover object-center" />
    </picture>
  );
}

/**
 * Welcome text on the wall above the figure: a cursor types a greeting and a short intro, then
 * keeps greeting the visitor in other languages while the last word rolls; a "Scroll down" hint
 * types itself at the bottom. Lives inside the Story stage (see story.tsx).
 */
export function Hero() {
  const { greetings, intro, lead, words, scrollHint } = site.hero;

  return (
    <section id="top" aria-labelledby="hero-heading" className="h-full">
      <div className="flex flex-col items-center px-4 pt-24 text-center lg:pt-20">
        {/* Full text for screen readers and search; the typed version below is decorative. */}
        <h1 id="hero-heading" className="sr-only">
          {greetings[0].text}, I&apos;m {site.name}, a {site.role.toLowerCase()} {lead} {words[0]}
        </h1>
        <Greeter greetings={greetings} intro={intro} lead={lead} words={words} hint={scrollHint} />
        <noscript>
          <p className="display-1 text-espresso">{greetings[0].text},</p>
          <p className="intro mt-4 text-espresso">
            {intro} {lead} {words[0]}
          </p>
        </noscript>
      </div>
    </section>
  );
}
