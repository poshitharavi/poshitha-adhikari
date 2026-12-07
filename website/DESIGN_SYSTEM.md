# Design system

The visual language of the portfolio, taken from the **"Building My Own Legacy"** posters in `../design-references/images-with-text/`. Warm golden light, quiet discipline, poster typography.

| What | Where |
|---|---|
| Tokens + text styles (single source of truth) | `src/app/globals.css` |
| Font loading | `src/app/layout.tsx` |
| Components | `src/components/ui/` |
| Living reference page | `/style-guide` (noindex) |
| Content (copy) | `src/data/site.ts` |

## Maintaining it

1. **Never hard-code** a hex colour, font family or one-off font size in a component. Use a token or text style. If something is missing, add it to `globals.css` first.
2. **Change in one commit:** token in `globals.css` → this doc → `/style-guide`. They must always agree.
3. **New component?** Put it in `src/components/ui/`, build it from tokens, add it to the table below and to `/style-guide`.
4. Rules from the `landing-page-design` skill still apply for **spacing, radius, motion, states and copy**. Its typography rule (one typeface, Geist) is **overridden** by the brand fonts below, by the owner's choice.

---

## Colour

Sampled from the poster pixels. Use the Tailwind names (`bg-cream`, `text-espresso`, `border-bark/20`, …).

| Token | Hex | Use | Contrast on cream |
|---|---|---|---|
| `cream` | `#F1CFA1` | Page background (sunlit wall) | — |
| `sand` | `#D2AD7F` | Surfaces, cards, image fallback | — |
| `clay` | `#8B6643` | Muted details. **Large text (24px+) or decoration only** | 3.5 : 1 |
| `copper` | `#A14B06` | Script accent. **Large text only** | 4.0 : 1 |
| `bark` | `#553720` | Body text, eyebrows, quote rules | 7.3 : 1 |
| `espresso` | `#491A01` | Headlines | 9.9 : 1 |
| `ink` | `#131209` | Primary buttons, darkest text | 12.7 : 1 |
| `ink-soft` | `#272727` | Primary button hover | — |
| `ink-raised` | `#1F1F1F` | Raised surfaces on `ink` (Work posters). From Work on, the page is dark: `ink` sections, cream text, sand labels; copper stays off dark surfaces (contrast) | — |

Rules: backgrounds are flat (no gradients). Copper is an accent, so use at most one copper element per screen.

## Typography

Three fonts, each with one job:

| Role | Font | CSS | Use |
|---|---|---|---|
| Display | **Anton** (+ Noto Sans Sinhala / Tamil 700 as fallbacks for those scripts) | `font-display` | Big uppercase headlines only |
| Script | **Mrs Saint Delafield** (may change, see `/style-guide`) | `font-script` | One or two accent words over a display headline |
| Body | **Montserrat** | `font-sans` (default) | Everything else: body, buttons, eyebrows |

### Text styles

Mobile size → desktop size (from `lg`, 1024px). Always use these classes, or the components that wrap them.

| Class | Spec | Component |
|---|---|---|
| `display-poster` | Anton, 48 → 60 (640px) → 96 (1024px) → 128px (1280px), lh 0.85, uppercase | Work poster titles only (`ProjectPoster`); a word over 13 letters steps down to 36px below 640px |
| `display-1` | Anton, 48 → 60 (640px) → 96px, lh 0.9, uppercase | `<Display level={1}>` (hero only) |
| `display-2` | Anton, 48 → 72px, lh 0.9, uppercase | `<Display level={2}>` (section titles) |
| `display-3` | Anton, 36 → 48px, lh 1, uppercase | `<Display level={3}>` |
| `intro` | Montserrat 500, 20/28 → 30/36 | hero sentence under the greeting |
| `script-1` | Script, 72 → 128px | `<Script>` |
| `script-2` | Script, 48 → 72px | `<Script level={2}>` |
| `eyebrow` | Montserrat 500, 12 → 14px, tracking 0.08em, uppercase | `<Eyebrow>` |
| `body-lg` | Montserrat 400, 18/28 | `<Text size="lg">` |
| `body` | Montserrat 400, 16/24 | `<Text>` |
| `body-sm` | Montserrat 400, 14/20 | `<Text size="sm">` |
| `label` | Montserrat 600, 14/20 | — |
| `button-md` / `button-sm` | Montserrat 600, 16/24 · 14/20 | `<Button>` |

### The signature composition

Script word layered over a display headline, slightly rotated, overlapping the first line:

```tsx
<h1 className="flex flex-col items-center">
  <Script className="relative z-10 -mb-2 -rotate-3 lg:-mb-6">Building</Script>{" "}
  <Display as="span" level={1} className="block">Software<br />that lasts</Display>
</h1>
```

Keep the script inside the same heading so screen readers read one sentence.

## Spacing, radius, motion

- **Spacing** (Tailwind steps only): 0, 0.5 (2px), 1 (4px), 2 (8px), 3 (12px), 4 (16px), 6 (24px), 8 (32px), 10 (40px), 12 (48px), 16 (64px), 20 (80px), 24 (96px).
- **Radius:** `rounded-full` for buttons and pills, `rounded-2xl` for cards. Nested radius = outer minus gap.
- **Motion:** easing `ease-out-expo` = `cubic-bezier(0.22, 1, 0.36, 1)`. 500ms for movement, 300ms for colour and opacity. Animate only `transform` and `opacity`.
- **Entrance:** add `reveal` and stagger with `[--reveal-delay:80ms]`. Rises 32px and fades in. Under `prefers-reduced-motion` it only fades.

## Components (`src/components/ui/`)

| Component | Props | Notes |
|---|---|---|
| `Display` | `level` 1–3, `as` | Espresso by default |
| `Script` | `level` 1–2, `as` | Copper, `display: block` |
| `Eyebrow` | `as` | Bark, tracked caps |
| `Text` | `size` lg / md / sm, `as` | Bark, `text-pretty` |
| `Quote` | children (use `<br />` for line breaks) | Poster quote with `“ ”` ornament rules |
| `Greeter` (`components/greeter.tsx`, client) | `greetings`, `intro`, `lead`, `words`, `hint` | Hero: a copper cursor types the greeting and intro, then types "Scroll down" at the bottom, then cycles the greeting through languages while the last word of "turning ideas into …" rolls (`.role-roll`/`.role-in`, copper) to the next one with each greeting (data in `site.hero`). Timing in `lib/greeter.ts`. Decorative; the h1 carries the text |
| `SiteNav` (`components/site-nav.tsx`, client) | `sections` | Section links printed on the wall: tracked caps in bark, no surface or border, underline draws in on hover. Top of the hero, scrolls away with it. Below 1024px: "Menu" text toggle and full height panel with staggered links |
| `SectionStub` | `id`, `index`, `label` | Placeholder target for a nav link until the real section is built. On `ink`, like Work, so the page stays dark after the film |
| `SmoothScroll` (`components/smooth-scroll.tsx`, client) | — | Lenis smooth wheel scrolling for the home page (`lerp` 0.1; touch stays native; in-page links glide). Off under reduced motion. `lib/smooth-scroll.ts` lets the story pause it while it plays |
| `Story` (`components/story.tsx`, client) | `start`, `children`, `after` | Pins the hero; the first scroll plays the frames by itself (about 1.2 s both ways, per part `ms` in `data/story.ts`, timeline in `lib/story.ts`) and lands on `after` (About) over a pinned typing loop; scrolling up from About rewinds. Input is blocked while it plays; in-page links skip it. One rAF throttled scroll listener; frames load coarse to fine after page load |
| `PillButton` | `href`, `download`, `external`, `tone` dark / light, children | Outlined hairline pill, `caps` label, `Plus` icon. Hover: label rolls up, "+" turns 90°. No `href` renders it disabled (half opacity, `aria-disabled`). `tone="light"` on dark surfaces; `external` opens a new tab |
| `ProjectPoster` (`components/project-poster.tsx`) | `project`, `index`, `count` | One Work project as a poster: number, year and status; script genre word over a `display-poster` title; the screen overlapping the title's last line; summary, Role, Stack and a link pill. Every poster shares one surface: `ink-raised` with a `cream/10` border, cream title, sand script and labels, `cream/70` summary, light pill (owner found the four colour tones childish, 2026-12-07). Landscape shots are contained on landscape screens and fill the space with a top left crop on portrait screens; phone shots stay whole with a ring frame. Data in `data/work.ts` |
| `Work` (`components/sections/work.tsx`) | `index` | Near black (`ink`) sheet with rounded top corners overlapping the last 96px of the story (About's bottom padding), header, the poster stack (`ol.poster-stack` > `li.poster-slot` with `--i`), disabled "All work" pill until that page exists |
| `Plus` | `className` | Drawn "+" mark (pill button icon) |
| `Button` | `href`, `variant` primary / secondary, `size` md / sm | No `href` renders disabled, so there are no dead links. Full hover, active and focus states |

## Imagery

- The hero photo is the scroll story's first frame: `public/images/story-start-desktop.jpg` (landscape screens) and `story-start-mobile.jpg` (portrait), cropped to match the frames exactly, served with art direction via `getImageProps`.
- Scroll story media lives in `public/story/`: `desktop/0000–0214.avif` (1600×900, upscaled from the 720p clips with light sharpening, about 7 MB), `mobile/` (508×900 centre crop, about 2.9 MB), `loop-desktop.mp4` / `loop-mobile.mp4` (typing loop behind About, same treatment), `grain.png` (128 px noise tile; `.story-grain` lays it over the story at 9% with overlay blending). Frames are drawn with high quality smoothing. Browsers without AVIF skip the frames and show the start photo, then the loop. Sources are in `design-references/scroll-video/` (raw clips and stills are git ignored). Landscape screens get desktop media, portrait screens get mobile media.
- Work screens live in `public/work/` (JPEG, 2400px wide at 2× for desktop shots, 780px for phone shots, under 200 KB each), captured with headless Chrome from the owner's own mockups and live sites. Blur other people's names and faces before using a screen.
- Text over photos goes in the empty wall above the figure, never over the figure's head.
- The originals show a sports-team logo on the cap. Prefer a logo-free edit before launch.

## Motion vocabulary (references: Lusion, GSAP)

Taken from the Lusion and GSAP style references (refero.design) the owner likes. Their design notes have no motion specs, so motion follows the patterns those sites are known for, on our `--ease-out-expo` curve.

- `caps` text style: 14px, weight 500, uppercase, -0.02em. Header, pill buttons, scroll cue.
- `.mask-reveal`: text slides up from behind an invisible edge (900ms). Wrap the element; stagger with `--reveal-delay`.
- `Greeter` + `.typer-caret`: typed greeting with a copper cursor (solid while typing, blinking while waiting).
- Pill hover: label roll + "+" quarter turn. Links: underline draws in.
- `menu-link`: mobile menu links arrive 60ms apart.
- **Smooth scrolling** (Lenis, as on romancaseres.cloud and zaylamonroe.framer.website): the wheel glides with weight instead of stepping; anchor links glide to their section. Touch keeps the phone's own scrolling. The scroll story pauses it while it auto plays. Off under reduced motion (anchor links then jump).
- **Poster stack** (Work): each `.poster-slot` sticks 24px from the top and is one screen tall, so the next poster slides up over it. The incoming slot tilts in at −3° and straightens as it lands (`rotate`, eased in and out, like a dealt card, after Zayla's tilted cards); while covered, `.poster` shrinks to 0.92 (from the top, `scale`) and `.poster-shade` darkens it to 45%. All CSS scroll driven animations on the list's `view-timeline` (no JavaScript); the section clips sideways overflow from the tilt. Browsers without scroll timelines, reduced motion and screens under 544px tall skip the tilt and the recede; short screens also drop the sticking. A focused poster comes to the front.
- Next, with the real sections: Zayla style scroll lit paragraphs (words light up as you scroll, B11) and headings rising letter by letter.
- All of it falls back to a plain fade (or nothing) under reduced motion.
- Kept from our brand, not taken from the references: colours, Anton / script / Montserrat fonts.
