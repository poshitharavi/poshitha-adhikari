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
| `accent` | `#3D55E2` | Accent blue (after yourcreative.com.au), for the black sections and the footer: lines, fills, dots. On black only for large text and graphics. Not used on the cream hero and About: there the script word, cursor, rolling word and links are `ink` (owner's call) | 3.6 : 1 on ink, 4.7 : 1 on paper |
| `accent-light` | `#6F82EE` | The accent for small text on black (numbers, tags) | 6.1 : 1 on ink |
| `bark` | `#553720` | Body text, eyebrows, quote rules | 7.3 : 1 |
| `espresso` | `#491A01` | Headlines | 9.9 : 1 |
| `ink` | `#000000` (pure black since 2026-12-08, was `#131209`) | Primary buttons, darkest text | 12.7 : 1 |
| `ink-soft` | `#272727` | Primary button hover | — |
| `ink-raised` | `#1F1F1F` | Raised surfaces on `ink` (Work cards). From Work on, the page is dark: `ink` sections, cream text, sand labels, dashed `cream/20` hairlines (ORYZO); accent stays off dark surfaces (contrast) | — |

Rules: backgrounds are flat (no gradients), except the footer's black to dark blue (owner's ask). The accent is an accent: keep it to a few small marks per screen.

## Typography

Three fonts, each with one job:

| Role | Font | CSS | Use |
|---|---|---|---|
| Display | **Anton** (+ Noto Sans Sinhala / Tamil 700 as fallbacks for those scripts) | `font-display` | Big uppercase headlines only |
| Script | **Mrs Saint Delafield** (may change, see `/style-guide`) | `font-script` | One or two accent words over a display headline |
| Body | **Montserrat** | `font-sans` (default) | Everything else: body, buttons, eyebrows |
| Mono | **Geist Mono** | `font-mono` | Technology labels only (`tech-label`, beside a logo), after romancaseres.cloud |

### Text styles

Mobile size → desktop size (from `lg`, 1024px). Always use these classes, or the components that wrap them.

| Class | Spec | Component |
|---|---|---|
| `display-poster` | Anton, 48 → 60 (640px) → 96 (1024px) → 128px (1280px), lh 0.85, uppercase | The Work heading only (after Lusion's giant "PROJECTS") |
| `display-1` | Anton, 48 → 60 (640px) → 96px, lh 0.9, uppercase | `<Display level={1}>` (hero only) |
| `display-2` | Anton, 48 → 72px, lh 0.9, uppercase | `<Display level={2}>` (section titles) |
| `display-3` | Anton, 36 → 48px, lh 1, uppercase | `<Display level={3}>` |
| `display-4` | Anton, 24 → 30px, lh 1, uppercase | group names in About's stack |
| `intro` | Montserrat 500, 20/28 → 30/36 | hero sentence under the greeting |
| `script-1` | Script, 72 → 128px | `<Script>` |
| `script-2` | Script, 48 → 72px | `<Script level={2}>` |
| `eyebrow` | Montserrat 500, 12 → 14px, tracking 0.08em, uppercase | `<Eyebrow>` |
| `body-lg` | Montserrat 400, 18/28 | `<Text size="lg">` |
| `body` | Montserrat 400, 16/24 | `<Text>` |
| `body-sm` | Montserrat 400, 14/20 | `<Text size="sm">` |
| `label` | Montserrat 600, 14/20 | — |
| `tech-label` | Geist Mono 400, 12/16, tracking 0.08em, uppercase | `TechList` labels |
| `tech-label-lg` | Geist Mono 400, 14/20, tracking 0.08em, uppercase | `TechList` labels at `size="lg"` (About) |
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
| `Script` | `level` 1–2, `as` | Accent, `display: block` |
| `Eyebrow` | `as` | Bark, tracked caps |
| `Text` | `size` lg / md / sm, `as` | Bark, `text-pretty` |
| `Quote` | children (use `<br />` for line breaks) | Poster quote with `“ ”` ornament rules |
| `Greeter` (`components/greeter.tsx`, client) | `greetings`, `intro`, `lead`, `words`, `hint` | Hero: an ink cursor types the greeting and intro, then types "Scroll down" at the bottom, then cycles the greeting through languages while the last word of "turning ideas into …" rolls (`.role-roll`/`.role-in`, accent) to the next one with each greeting (data in `site.hero`). Timing in `lib/greeter.ts`. Decorative; the h1 carries the text |
| `SiteNav` (`components/site-nav.tsx`, client) | `sections` | Section links printed on the wall: tracked caps in bark, no surface or border, underline draws in on hover. Top of the hero, scrolls away with it. Below 1024px: "Menu" text toggle and full height panel with staggered links |
| `SectionStub` | `id`, `index`, `label` | Placeholder target for a nav link until the real section is built. On `ink`, like Work, so the page stays dark after the film |
| `SmoothScroll` (`components/smooth-scroll.tsx`, client) | — | Lenis smooth wheel scrolling for the home page (`lerp` 0.1; touch stays native; in-page links glide). Off under reduced motion. `lib/smooth-scroll.ts` lets the story pause it while it plays |
| `Story` (`components/story.tsx`, client) | `start`, `children`, `after` | Pins the hero; the first scroll plays the frames by itself (about 1.2 s both ways, per part `ms` in `data/story.ts`, timeline in `lib/story.ts`) and lands on `after` (About) over a pinned typing loop; scrolling up from About rewinds. Input is blocked while it plays; in-page links skip it. One rAF throttled scroll listener; frames load coarse to fine after page load |
| `PillButton` | `href`, `download`, `external`, `tone` dark / light, children | Outlined hairline pill, `caps` label, `Plus` icon. Hover: label rolls up, "+" turns 90°. No `href` renders it disabled (half opacity, `aria-disabled`). `tone="light"` on dark surfaces; `external` opens a new tab |
| `WorkCard` (`components/work-card.tsx`) | `project`, `delay` | One project in the Work grid, after lusion.co/projects: rounded 16:10 picture on `ink-raised` (phone screens stand on a blurred copy of themselves), category with the status, name in `display-3`, then the stack as logos (`TechList`, `sm`). The whole card links to `/work/<slug>`, named by its heading. Hover: picture zooms to 1.04, the name rolls letter by letter (`RollText`). Blurs in on first view (`data-rise data-blur`) |
| `TechList` (`components/ui/tech-list.tsx`) | `items`, `surface`, `size`, `columns`, `sequence` | Technologies, each a brand logo and a `tech-label` (after romancaseres.cloud): a wrapping row, or with `columns` (1, 2, or 2 → 4 from 1536px) a grid so logos line up. `size`: `sm` 16px logos (cards), `md` 20px, `lg` 24px with `tech-label-lg` (About). `sequence` (the first item's place) makes items light up in turn (Sequence, below). Logos from Simple Icons (CC0) via `lib/tech.ts`, which names every technology the site may use (`Tech` type); Amazon and Java have no logo there, so they get a lettered tile. A logo keeps its brand colour unless it would vanish on the `surface` (contrast under 2.2 on dark, 1.6 on light): then cream or ink. Used on cards and project pages |
| `TechLogo` (`components/ui/tech-logo.tsx`) | `name`, `surface` | One technology's logo (or lettered tile) in its readable colour, as above. Decorative: the name always sits beside it. Used by `TechList` |
| `RollText` (`components/ui/roll-text.tsx`) | `text` | Lusion letter roll for the nearest `.group`: each letter slides up and a copy rolls in, 18ms apart; words never break. Decorative, pair with `sr-only` text |
| `SiteFooter` (`components/site-footer.tsx`, in `app/layout.tsx`) | none (content in `site.footer`, `site.links`) | The footer on every page, after yourcreative.com.au's: a panel with 24px rounded top corners (no edge line, owner removed it), overlapping the page end by 24px, whose colour runs from black at the top into the full accent blue at the bottom (`.footer-panel`, with fine grain against banding; the one gradient background on the site, owner's ask). Email, Résumé (CV download) and Connect side by side (stacked on phones) (LinkedIn, GitHub, Facebook, Instagram and X as 40px round outline buttons with the brand mark, named for screen readers and in a tooltip, filling cream on hover; a link left empty in `site.links` is not shown) · a cream (`paper`) "Say hello" button that opens an email, with no text beside it (owner) · the sections in caps (two columns on phones) and the copyright, on a fine cream rule (15%), split at the column gutter on desktop. Then the full name, "Poshitha Adhikari", in plain mixed case Montserrat 600 across the full width (two lines on phones), sized to its natural letter shapes, a pale tint of the blue at 50% (after yourcreative.com.au's wordmark), rising 40px into place when it scrolls in. Text white or white 75% |
| `FooterObjects` (`components/footer-objects.tsx`, client) + `lib/footer-scene.ts` | `lines` | Small matte clay 3D objects and characters drifting through the footer name (owner's idea). Objects, with detail (keys, app tiles, code on screen, buttons): a game controller, laptop, phone, shuriken, sci-fi helmet, bat and toy blaster. Original cartoon characters: a robot, a hooded ninja, a ghost, a cat and an astronaut, which face the viewer and sway while the objects tumble. All built from primitives in cream, white, pale blue, accent and navy, with no one else's characters or logos (owner chose original nods over Naruto, Iron Man, Batman and PlayStation). The name is a plane in the scene at the wordmark's exact place, so they pass in front of the letters or behind them, and ease away from the pointer; twelve on wide screens, seven on phones, about 4.5% of the width each. three.js loads only near the footer, the scene renders only while on screen; under reduced motion or without WebGL the plain wordmark stays |
| `Cursor` (`components/cursor.tsx`, client, in `app/layout.tsx`) | none | The site cursor, after yourcreative.com.au: a 30px frosted grey circle that follows the pointer a touch behind. Over links, buttons and tabs: a small white dot in a thin white ring. Over projects (`data-cursor="view"`: Work cards, project tiles, next project): a white circle twice the size with a dark arrow and a soft dark edge, and the card lights up as a whole (`.card-glow` on its picture: a 6px lift, white edge and glow, a light that follows the pointer, a sheen that sweeps across once; edge and glow only under reduced motion). Hidden over text fields (native text cursor) and off the page. Mouse only, from 1024px; the native cursor is hidden only once it runs (`html.has-cursor`). Under reduced motion it sits exactly under the pointer |
| `BackPill` (`components/back-pill.tsx`) | `href`, `label` | The fixed back pill on the projects pages (Home on `/projects`, All projects on a project page). Slides up out of view while scrolling down so it never covers text; returns on any scroll up, near the top, or while it has keyboard focus. Plays the page cover transition |
| `ProjectDetail` (`components/project-detail.tsx`) | `project`, `index`, `count`, `next` | The project page (`app/projects/[slug]`), after Lusion's: one row with the intro (number, category, year, `display-2` name, summary, story, Role, Status, Stack as logos, link pill), the gallery screens with captions, and a cream "Next project" card. Landscape screens from 1024px: the row pins and slides sideways as you scroll down (`.gallery`, height worked out from the screens so the slide is 1:1). Elsewhere: one column. Fixed "All projects" pill to `/projects` |
| `ProjectStory` (`components/project-story.tsx`) | `project`, `story`, `next` | A project on one page, used when a project has `storyline` (SED). Header: the year with a context tag (for example Internship), then the `display-1` name across the page. Then one large description (Montserrat 500, about 23px on desktop, 8 of 12 columns): what the application is, the technologies; its special points (asterisks in the data: the stack, SQL in depth, waterfall delivery) are highlighted like a marked up file, black text on a white marker; the markers sweep in all at once, quickly, on arriving at the page (once the paragraph is in view, after the page cover lifts) and what the work gave; its words light up from dim to full as each line scrolls up. Beside it on the right, a summary column without a heading (facts, then the stack), sticky on large screens and below the description on phones. Then the pictures as a flow: smaller (about 28rem), numbered with their captions, on a dashed line with a white dot and a white number per picture (labels on pictures have white lines), alternating either side of the line from 1024px (on the left of it on phones); each picture rises into place as it scrolls in. With `layout: "sideways"` (YOGO) the page is instead one row like the gallery pages (`ProjectDetail`): the intro (name, description, summary) as the first panel, filling the first screen on its own, then the pictures numbered in white sliding in after it, then the next project card (`GalleryNext`, shared with `ProjectDetail`); it pins and slides sideways on landscape screens from 1024px, one column elsewhere. Scroll driven; shown plainly where unsupported or under reduced motion. Then a compact next project link |
| `LiveLink` (`components/ui/live-link.tsx`) | `href`, `label`, `preview?`, `previewSide?` | A link to a live product, under the description on story pages: a pulsing green Live dot, the site address in Geist Mono and a round arrow that lifts; it fills cream on hover. With a mouse, hovering opens a small preview of the site (the project's cover) above or below it. New tab. On the projects page, a tile with `live` shows a cream "Live site" pill over the picture's top right corner on hover (always on touch screens) |
| `Work` (`components/sections/work.tsx`) | `index` | Near black (`ink`) layer that covers About (the cover, below): giant `display-poster` "Work" with the count and a ↘ arrow, the intro, a dashed hairline, then a two column `WorkCard` grid (one column on phones), "See all projects" `DotButton` to `/projects` (the all projects page: same header, grid and smoke trail, every project). Starts 100svh early (`-mt-[100svh]`) to overlap the story's cover room |
| `FluidTrail` (`components/fluid-trail.tsx`, client) | none | Smoke trail behind the Work grid, after lusion.co/projects: moving the mouse draws a broad ribbon of clear gel after lusion.co (an almost clear frosted inside, pastel thin film colours at its curved edges and a white glint; owner 2026-12-11; was white liquid glass, before that a warm smoke) that flows and fades in about a second and a half. A WebGL2 stable fluids simulation (`lib/fluid.ts`, settings in its `CONFIG`) on a transparent canvas one screen tall that sticks to the top while the section scrolls; content after it must be `relative` to sit on top. Mouse or pen only, off under reduced motion and without WebGL2; runs only while the section is on screen and for 3 s after the pointer last moved. Cleanup frees the GPU resources but keeps the WebGL context (React mounts effects twice in development, and a lost context paints the canvas as a white box); if the browser drops the context anyway, the canvas hides itself. Decorative |
| `DotButton` | `href`, children | Pill for dark surfaces, after Lusion's "See all projects": cream hairline pill with a white dot. Hover or focus: the dot swells into a white circle that fills the pill (clipped by its outline, so the front sweeps as an arc; owner 2026-12-11, was accent turning cream); the label turns ink and slides into the dot's place, an arrow comes in; leaving plays it back. Motion in `globals.css` (`.dot-button`), transform only; reduced motion keeps the colour change. No `href` renders it disabled |
| `ProjectIndex` (`components/project-index.tsx`, client) | `entries`, `images` | Every project as tiles on `/projects` (like `WorkCard`; real covers for projects with pages, plain colour picsum placeholders for the rest, PLACEHOLDER until screens come) (data `data/projects.ts`): search (name, company, kind, tech), show all / company work / side projects, sort newest / oldest / A to Z, live count, empty state with "Clear search". Tiles: picture with the years, company and category, name in `display-4`, company and category, summary, accent badges for team work and "Agile sprints" (outlined for solo), stack logos; tiles with a page link to it |
| `PageTransition` / `TransitionLink` (`components/page-transition.tsx`, client) | `href` | Page change behind a cover, after the owner's reference: a near black panel (`#161616`, paper hairline edge) wipes up while the page dims, holds while the next page loads, then carries on up and off; the new page starts at its top or at the link's `#section`. Mounted once in the root layout; `DotButton` and the Projects page's Home pill use it. Reduced motion: plain navigation |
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
- `Greeter` + `.typer-caret`: typed greeting with an ink cursor (solid while typing, blinking while waiting).
- Pill hover: label roll + "+" quarter turn. Links: underline draws in.
- `menu-link`: mobile menu links arrive 60ms apart.
- **Smooth scrolling** (Lenis, as on romancaseres.cloud and zaylamonroe.framer.website): the wheel glides with weight instead of stepping; anchor links glide to their section. Touch keeps the phone's own scrolling. The scroll story pauses it while it auto plays. Off under reduced motion (anchor links then jump).
- **The cover** (About → Work): Work rises over About as a layer instead of both scrolling up together. Over one screen of scroll About stays put and dissolves (fades, blurs to 12px, shrinks to 0.94, done by 80%), the typing loop behind darkens to 70% `ink`, and Work rises as a sheet 90% wide that widens to full width as it covers. CSS scroll driven animations on Work's `view-timeline` (`--work-cover`, shared through `timeline-scope` on the home `main`); the story keeps its stage pinned one extra screen (cover room). Off under reduced motion and without scroll timelines (Work then simply scrolls up).
- **Blur in** (ORYZO): `data-blur` next to `data-rise` adds a 16px blur that clears as the element rises in (900ms). Used on the Work header and cards.
- **Smoke trail** (Lusion): on the Work section the mouse stirs a warm smoke behind the cards (`FluidTrail`). Feedback for the pointer, never in the way: it stays under the cards and text and fades in about a second.
- **Sequence**: `data-seq` items inside an `InView` start at 25% and light up one after another, 45ms apart after a 500ms wait (`--seq` is the item's place), 600ms each; logos inside also turn from grey to colour and grow from 0.7. Used on About's stack (`TechList sequence`). Reduced motion: shown at full strength.
- **Letter roll** (Lusion): `RollText` on card names and the next project card.
- **Project gallery** (Lusion): on project pages the row of screens slides sideways with the scroll (`gallery-slide`, linear, on the section's `contain` range); the intro and screens arrive with `.reveal` / `.mask-reveal` on load.
- Next, with the real sections: Zayla style scroll lit paragraphs (words light up as you scroll, B11) and headings rising letter by letter.
- All of it falls back to a plain fade (or nothing) under reduced motion.
- Kept from our brand, not taken from the references: colours, Anton / script / Montserrat fonts (Geist Mono added for technology labels only).
