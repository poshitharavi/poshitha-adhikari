# Portfolio — Agent Onboarding

Read this file first. It is the single source of truth for what this folder is, where the work stands, and how to continue it. **Update the "Status" and "Decision log" sections whenever you finish a piece of work** so the next agent starts on track.

---

## 1. Mission

Build a personal portfolio website for **Poshitha, a senior full-stack software engineer**.

- **Format:** a single, straightforward, attractive **landing page** (one scrolling page, no CMS, no blog for now).
- **Goal:** a visitor (recruiter, hiring manager, client) understands within ~5 seconds who Poshitha is, what they build, and how to get in touch, and leaves with a strong, memorable impression.
- **Primary CTA:** contact / hire (email, LinkedIn, GitHub, CV download).
- **Quality bar:** feels hand-crafted and premium, not like a template. Fast, responsive, accessible.

## 2. Tech stack

| Area | Choice |
|---|---|
| Framework | **Next.js 16** (App Router, `src/` dir, Turbopack) |
| UI | **React 19** |
| Language | TypeScript (strict) |
| Styling | **Tailwind CSS v4** (CSS-first config in `src/app/globals.css`, no `tailwind.config.js`) |
| Lint | ESLint 9 (`eslint-config-next`) |
| Package manager | npm |
| Import alias | `@/*` → `src/*` |

> ⚠️ Next 16 / Tailwind 4 differ from older versions. Before using a Next.js API you're unsure about, check the bundled docs in `website/node_modules/next/dist/docs/` (see `website/AGENTS.md`).

### Commands

All commands run from `website/`:

```bash
cd website
npm run dev     # local dev at http://localhost:3000
npm run build   # production build — must pass before calling work done
npm run start   # serve the production build
npm run lint    # lint
```

## 3. Folder map

```
Portfolio/
├── AGENTS.md              ← you are here (mission, status, decisions)
├── CLAUDE.md              ← imports AGENTS.md for Claude Code
├── design-references/     ← visual mood references (NOT part of the app, never shipped)
│   ├── images-with-text/  ← poster versions: "Building My Own Legacy"
│   ├── without-text/      ← clean photos (candidates for hero imagery)
│   └── scroll-video/      ← scroll story sources: clips/ and stills/ (git ignored), previews
└── website/               ← the Next.js project (run all npm commands here)
    ├── AGENTS.md          ← Next.js version notes (auto-maintained by `next dev`)
    ├── package.json
    ├── public/            ← static assets actually served by the site
    └── src/app/
        ├── layout.tsx     ← root layout, fonts, metadata
        ├── page.tsx       ← the landing page
        └── globals.css    ← Tailwind v4 import + design tokens
```

To use a reference image on the site, copy (or export an optimized version) into `website/public/`; never import from `design-references/`.

Planned (create as needed, inside `website/`): `src/components/sections/*` (one file per page section), `src/components/ui/*` (small reusable pieces), `src/data/*.ts` (all portfolio content as typed data, so copy edits never touch layout code).

## 4. Visual direction (from `design-references/`)

> **The design system is documented in [`website/DESIGN_SYSTEM.md`](website/DESIGN_SYSTEM.md). Read it before any UI work.** Tokens live in `website/src/app/globals.css`, components in `website/src/components/ui/`, live reference at `/style-guide`.

The references define the mood: **"Building My Own Legacy"** — quiet discipline, ambition, warm and cinematic.

- **Palette:** warm sand / beige wall (~`#E9CFA0`–`#F2DDB4`), deep espresso brown (~`#3B1E0F`–`#4A2412`) for headlines, burnt-orange/copper accent (~`#B5651D`), soft concrete floor tones. Golden-hour light with diagonal window-shadow streaks.
- **Typography:** very large, heavy, condensed uppercase display type (poster style) paired with an elegant handwritten script accent word; small, letter-spaced uppercase sans for supporting lines and quotes.
- **Composition:** centered, symmetric, lots of negative space; the figure overlaps the headline (text behind / subject in front) — a strong candidate for the hero.
- **Motifs:** short quote blocks with thin rules and quotation marks; diagonal light-shadow overlay.
- **Note:** the photos show a cap with a sports-team logo. If used on the live site, consider an edited/cropped version without the trademark.

**Brand fonts (set, in `website/src/app/layout.tsx`):** Anton = display headlines (uppercase), Mrs Saint Delafield = script accent word (accent blue), Montserrat = body, buttons and small tracked caps. Geist Mono = technology labels only. Utilities: `font-display`, `font-script`, `font-sans`, plus `display-1`, `display-2`, `script-1`, `eyebrow` in `globals.css`.

**Brand colours (sampled from the posters, Tailwind names):** `cream` #F1CFA1 · `sand` #D2AD7F · `clay` #8B6643 · `accent` #3D55E2 (was copper #A14B06; `accent-light` #6F82EE for small text on black) · `bark` #553720 · `espresso` #491A01 · `ink` #131209.

Live reference page: `/style-guide` (noindex) shows fonts, script alternatives and colour swatches.

## 5. Page sections

**The section list, order, purpose and status live in [`docs/sections.md`](docs/sections.md). Read it before building or reordering any section.**

Short version: Hero → About → Work → Experience → Skills → Beyond the code → Principles → Contact → Footer. Primary audience is recruiters; the goal is job enquiries.

## 6. Working rules for agents

- Keep it **one landing page** unless the owner asks otherwise.
- Content lives in `src/data/`, not hard-coded inside components.
- Prefer Server Components; add `"use client"` only for interactivity/animation.
- Use `next/image` and `next/font`; keep Lighthouse performance & accessibility high.
- Mobile-first and fully responsive; respect `prefers-reduced-motion`.
- Don't invent personal facts (employers, dates, metrics). Use clearly marked placeholders (`TODO:`) and list them under "Open questions".
- Run `npm run build` and `npm run lint` before declaring a task done.

## 7. Status

- [x] Next.js 16 project scaffolded in this folder (TS, Tailwind 4, ESLint, App Router, `src/`).
- [x] Reference images moved into `design-references/`.
- [x] Next.js project moved into `website/`; `design-references/` and docs stay at the root.
- [x] This onboarding doc created.
- [ ] Confirm content (bio, experience, projects, links) with the owner.
- [x] Template code removed; design tokens, text styles (`heading-1`, `body-3`, …) and motion in `website/src/app/globals.css`.
- [x] Hero: full screen photo = first frame of the scroll story (closed laptop; wide crop on landscape screens, tall crop on portrait). Copy: a copper cursor types "Hello," then "I'm a senior full stack engineer" then "turning ideas into products." whose last word rolls (web apps, mobile apps, clean APIs, live systems; `site.hero.words`), then cycles the greeting (Ayubowan in Sinhala, Vanakkam in Tamil, Hola, Bonjour, Ciao, Hallo) with a language label above (`components/greeter.tsx`, data in `site.hero`). Section links printed on the wall at the top, transparent, scrolling away with the hero (`components/site-nav.tsx`, sections in `site.sections`); a typed "Scroll down" hint at the bottom (owner asked for it); sections are placeholders (`components/section-stub.tsx`) until built. Name is in the hidden h1 and the page title, not shown. No header or CV button on the hero (owner removed it); the CV file stays at `website/public/cv/poshitha-adhikari-cv.pdf` (old CV) for a later section, with `PillButton` ready to use. No contact button or side quotes (owner removed them). Copy lives in `website/src/data/site.ts`.
- [x] Design system: tokens, text styles, `ui/` components (Display, Script, Eyebrow, Text, Quote, Button, PillButton), `DESIGN_SYSTEM.md`, `/style-guide`.
- [x] Contact email confirmed by the owner (raviposhitha@gmail.com). Social links (LinkedIn, GitHub, Facebook, Instagram, X) in `site.links`.
- [x] Section plan documented in `docs/sections.md`.
- [x] Scroll story between Hero and About (`components/story.tsx`, data `data/story.ts`, media `website/public/story/`): the hero photo (closed laptop) pins and the first scroll plays it by itself in about 1.2 s (rewinds at the same pace): the laptop opens, the places flash past (café, tea hills, night city, beach), back to the wall, then a typing loop stays behind About, printed on the wall. Sounds (click per location, ambience) still to add once the owner sends the files.
- [x] Work: Lusion style card grid with four sample projects (FlexPOS, Saranga Nanayakkara Photography, Panchikawaththa, Event Invitation Portal) and one project page each at `/work/<slug>` (intro, screens sliding sideways, next project); `components/sections/work.tsx`, `components/work-card.tsx`, `components/project-detail.tsx`, `app/work/[slug]/page.tsx`, data `data/work.ts`, screens `public/work/` (captured from the owner's mockups and live sites, other people's names blurred). Work covers About as a layer (About stays put and dissolves, CSS scroll driven). Lenis smooth scrolling (`components/smooth-scroll.tsx`), paused while the story plays. Sections after Work are dark. "All work" pill disabled until the separate page exists. References: `design-references/refero/oryzo-ai.md`, lusion.co/projects.
- [ ] Remaining sections (About content, Experience, Skills, Beyond the code, Principles, Contact, Footer) and the separate all work page.
- [ ] Polish, responsive QA, SEO metadata, deploy (likely Vercel).

## 8. Open questions (for the owner)

- Full display name, title, location, and the one-line tagline.
- Experience history, key projects (with links/outcomes), tech stack list.
- Contact links (email, LinkedIn, GitHub). Updated CV to replace the old one in `website/public/cv/` (the old one lists referees' phone numbers and emails; remove them before going live).
- Should the hero use the reference photo (is it the owner?), and is a logo-free edit available?
- Domain + hosting preference.

## 9. Decision log

| Date | Decision |
|---|---|
| 2026-11-25 | Stack: Next.js 16 + React 19 + TypeScript + Tailwind 4, npm. Single landing page. |
| 2026-11-25 | Layout: app lives in `website/`; root holds docs + `design-references/`. Git repo is at the root. |
| 2026-11-25 | Design rules: follow the `landing-page-design` skill (Geist only, Tailwind scale, spacing tokens, no bg gradients, `cubic-bezier(0.22,1,0.36,1)` motion). Build section by section. |
| 2026-11-25 | Hero: owner wants the image alone as the background, no overlaid text or nav for now. Hero is `min-h-svh`. |
| 2026-11-25 | Fonts and colours taken from the poster images (owner's request). This overrides the landing-page-design skill's "one typeface / Geist" rule: three fonts are intentional. Script font may still change (alternatives on `/style-guide`). |
| 2026-11-25 | Design system established (`website/DESIGN_SYSTEM.md`). Token change = update `globals.css` + doc + `/style-guide` in the same commit. |
| 2026-11-25 | Audience: recruiters first (goal: job enquiries), plus anyone wanting to know Poshitha personally. Adds a "Beyond the code" lifestyle section. Hero photo + headline will be redesigned by the owner. |
| 2026-11-25 | Visual direction taken from "Building My Own Legacy" references (warm sand + espresso + copper, condensed display + script). |
| 2026-11-25 | Hero copy: name as headline plus role line; owner removed the button and side quotes. Facts come from the owner's career history, never invented. |
| 2026-11-25 | Motion and chrome follow the Lusion and GSAP references (mask reveals, pill text roll, "+" marks, outlined pills). Brand colours and fonts stay. See DESIGN_SYSTEM.md "Motion vocabulary". |
| 2026-11-26 | Tried the landonorris.com fonts (Mona Sans + Gloock as a stand in for Brier); owner reverted. Brand fonts stay Anton, Mrs Saint Delafield, Montserrat. |
| 2026-11-26 | Hero became a multilingual welcome (owner's idea): typed greeting cycling through languages + "based in Sri Lanka" intro. Name and role line removed from view. Noto Sans Sinhala / Tamil added for those greetings. |
| 2026-11-26 | Top section navigation (Jemini style pill, mobile full height menu) and a scroll prompt pill linking to About. References: jemini.co (nav, big type), zaylamonroe.framer.website (text animations, planned for sections). Section placeholders added so nav links are never dead. |
| 2026-11-26 | Owner removed the scroll prompt and asked for the nav to look printed on the wall: transparent text links, not a floating pill, not sticky. |
| 2026-11-26 | Hero → About transition is a scroll scrubbed image sequence made from the owner's Veo clips (image sequence chosen over a scrubbed video for smooth reverse scrolling on every device). Hero photo switched to the story's first frame (closed laptop). About sits in a frosted panel over a typing loop, no fill colour. |
| 2026-11-26 | Owner found scrubbing slow: the story now auto plays from the first scroll (about 4 s) and rewinds when scrolling up from About; scroll input is ignored while it plays. |
| 2026-11-26 | Story quality: frames re-encoded as AVIF at 1600×900 with light sharpening (+1.2 MB desktop, +0.6 MB phone vs WebP 1280), sharper typing loop, high quality canvas smoothing, fine film grain overlay. Compared WebP/AVIF at 1280/1600/1920 before choosing. |
| 2026-11-26 | About printed on the wall (owner removed the frosted panel), middle kept clear for the person; phones put facts and story on a cream sheet. Story plays forward at the rewind pace (`speed` 2.2, about 1.2 s each way). |
| 2026-12-07 | Work moves away from video (owner): a poster stack picked over a hover index and a sticky split; no scroll takeover. Four sample projects from the owner's documented side projects for now; the full list goes on a separate page later. Recede effect is CSS scroll driven only (progressive enhancement), no JS scroll listener. |
| 2026-12-07 | Owner found the cream Work sheet and four colour posters childish and pointed at romancaseres.cloud and zaylamonroe.framer.website for smoothness. Work and everything after it now sit on `ink` (#131209), posters share one `ink-raised` (#1F1F1F) surface, incoming posters tilt in (after Zayla), and Lenis smooth scrolling was added (both references use it). Owner will share refero.design style notes for both sites for the next pass. |
| 2026-12-07 | Owner still wanted more: follow the ORYZO refero notes (saved in `design-references/refero/`) and Lusion's projects and project pages. Work became a Lusion card grid (owner's pick over keeping the posters or a full width list) with project pages built now (owner's pick), and About → Work became a cover: About stays put and dissolves while Work rises over it. Brand fonts kept (Anton, script, Montserrat); ORYZO's colour, hairlines and blur in adopted. 4 to 6 extra screens per project captured from mockups and live sites; Saranga's 3D home never finished loading headless, so his page uses albums and booking. |
| 2026-12-07 | Technology logos (romancaseres.cloud style) on Work cards, project pages and About: Simple Icons (CC0) via `lib/tech.ts`, brand colours kept unless they vanish on the surface. About rebuilt after romancaseres.cloud's about: lead and supporting paragraphs left, skills by group with logos right; quick facts dropped. Geist Mono added for technology labels only. |
| 2026-12-08 | About's stack, after the owner asked for something more creative and then turned down a sentence version: groups again, presented clearly and laid out like a full stack system (Frontend and Mobile left, Backend and Data right, Cloud and tools across the bottom), Anton group names over dashed rules, tools in aligned columns that light up in turn. Heading changed to "Meet / Poshitha": the name was shown nowhere on the page. |
| 2026-12-08 | Work gets a smoke trail after lusion.co/projects (owner's screen recording): a WebGL2 fluid simulation written for the site (`lib/fluid.ts`, no library), recoloured warm (cream with copper and sand fringes) for the dark section. Mouse only, off under reduced motion, idle when the pointer rests. |
| 2026-12-08 | Work renamed Projects on the landing page (owner). The all projects page is built at `/projects` (every project, same grid and smoke trail) and project pages moved to `/projects/<slug>`. The "See all projects" button follows Lusion's (owner's screen recording): a dot that swells into a fill, recoloured copper to cream for this site (`DotButton`). |
| 2026-12-08 | All projects page lists every project (owner): company work from 2018 to ZeroBeta and the side projects, from the owner's career story and repo dates (`data/projects.ts`, DRAFT for review). Owner OK'd naming employers and clients. Team work and agile sprints are marked on each row (owner's ask). Search, filter (company or side) and sort (newest, oldest, A to Z) on the page. |
| 2026-12-08 | Owner found the dark sections vintage: `ink` is now a neutral near black (#0B0B0B) and text on dark sections is `paper` (#EDE6DA, a cooler cream, owner's pick); the copper wash on placeholder photos was removed. Landing to Projects page (and back) changes page behind a near black cover panel that wipes up and off, after the owner's screen recording (`PageTransition`). |
| 2026-12-08 | Dark sections go pure black (`ink` #000, owner's reference: devbyroman's all projects page). The trail became white liquid glass (highlights, rim, almost no fill; less swirl, flows longer) and starts at Projects only (owner tried it over the hero and About, then asked to keep it to Projects). Hero and About text moved from espresso and bark to ink, to match the serious palette. |
| 2026-12-08 | Company projects get story pages one by one, from the owner's own account (`work.archive`, same page as the selected projects, not on the home page). First: SED web system at `/projects/sed`. Pictures are AI illustrations the owner makes from prompts, cut out of one collage into scenes on black (`public/work/sed/`) that float without frames, numbered as steps; the stack scene carries the real technology names as labels (`Shot.bare`, `Shot.notes`). |
| 2026-12-08 | Project pages trial a short page on SED (owner found the long story too long): two lines, facts and stack, then the project as five clickable slides (what it does, how I worked, what I learned) that play by themselves, then the next project (`ProjectFlow` + `ProjectSlides`, chosen by `Project.flow`). The other pages keep `ProjectDetail` until the owner approves. Every project link (cards, tiles, next project, back pills) plays the page cover transition. |
| 2026-12-08 | Owner wanted a serious colour in place of the copper orange and pointed at yourcreative.com.au/projects/doshii: the accent token is now `accent`, their blue #3D55E2 (owner's pick over their deep purple or no colour), with `accent-light` #6F82EE for small text on black, where the blue is only 3.6:1. Their cursor rebuilt for the site (`Cursor`). Their footer is next. |
| 2026-12-08 | Footer built after yourcreative.com.au's, first in flat accent blue, then (owner) a gradient from black at the top to a dark accent blue at the bottom, the one gradient background on the site: lead line, email, CV, LinkedIn and GitHub (links from the CV), a "Say hello" email call to action, sections, copyright and a full width "POSHITHA" wordmark that rises in. On every page (root layout). Their acknowledgement, flags, partner logos and newsletter have no counterpart here and were left out. |
| 2026-12-08 | Footer reworked through a design loop (owner asked for a self review in the browser): three fresh critics (brief, design system, blind craft against yourcreative.com.au's footer) per round until all passed. Five rounds in two pieces. Result: a panel with rounded top corners and a hairline edge, black at the top into the full accent blue at the bottom with grain; cream text; one cream "Say hello" button; labelled LinkedIn and GitHub pills; sections on a fine rule (two columns on phones, "All projects" dropped as a repeat of Projects); a full width pale blue wordmark, taller and condensed on phones. |
| 2026-12-08 | Owner: the footer wordmark becomes the full name "Poshitha Adhikari" in plain mixed case (Montserrat 600, pale blue at 50%, two lines on phones), after a look at how yourcreative.com.au sets theirs. The blue does not suit the cream hero and About: there the accent is now ink (owner's pick over charcoal, forest green and oxblood): script word, typing cursor, rolling word (now semibold) and About links. Blue stays for the black sections and the footer. |
| 2026-12-08 | Footer: the lead line and the call to action text were removed (owner), leaving Email, CV, Connect (LinkedIn, GitHub, Facebook, Instagram and X from the owner, as round logo buttons) and "Say hello"; the top edge line was removed. Then (owner's idea) matte clay 3D objects drift through the name, in front of and behind the letters (`FooterObjects`, `lib/footer-scene.ts`, three.js added, loaded only near the footer). Original nods only: the owner asked for Naruto, Iron Man, Batman and PlayStation objects and chose original look-alikes instead of trademarked characters. |
| 2026-12-08 | Footer objects (owner): smaller and more detailed, headphones and the headband removed, and five original cartoon characters added (robot, hooded ninja, ghost, cat, astronaut) that face the viewer and sway. |
| 2026-12-08 | SED page rebuilt as a story (owner: forget the slides, explain the business area and the technologies, pictures at the bottom right following the scroll): `ProjectStory` + `StoryShots`, data in `Project.storyline`. Five chapters (business area, what it does, technologies with what each did, how I worked, what I learned); a sticky picture card at the bottom right changes with the block in view, in the direction of the scroll. The slides version (`ProjectFlow`, `ProjectSlides`) was removed. Copy is from the owner's account, DRAFT for review. |
| 2026-12-08 | SED page simplified (owner removed the chapters): facts and stack, one large description (what it is, technologies, what it gave) whose words light up on scroll, then the pictures rising into place in a staggered layout, then the next project. The sticky picture card (`StoryShots`) was removed. |
| 2026-12-08 | SED page layout (owner): the name across the top, the description on the left with the summary (facts and stack) on the right, then the pictures smaller and flowing down the page, numbered on a dashed line and alternating sides, then the next project and the footer. Description cut to one short paragraph in smaller type; the tag above the name now reads Internship. |
| 2026-12-08 | Second story page: Seylan Bank mail and transport management at `/projects/seylan-mail` (owner's account: mail tracking between the mail department, departments and branches, plus the department's vehicle section; solo, internship). Five illustrations cut from the owner's collage into `public/work/seylan/` (mail room, routes, handover, vehicles, stack with the real technology names as labels); the picture flow is hidden for a story without pictures. |
| 2026-12-09 | Third story page: GB Garments warehouse and management system at `/projects/gb-garments` (owner's account: Belgian safety wear maker, factory in Avissawella; Spring Boot web app with JSP for the office, Android handhelds with built in scanners for the warehouse; team of three, six months on site). JSP added to `lib/tech.ts` as a lettered tile. Five illustrations cut from the owner's collage into `public/work/gb-garments/`; these scenes touched each other, so their edges fade into the black. |
| 2026-12-09 | Fourth story page: YOGO corporate portal at `/projects/yogo-corporate` (owner's account: businesses book YOGO taxis for staff, keep their profile, billing and bill payments in the portal; Link Lanka, React, Bootstrap, Spring Boot, MySQL). Five portal designs the owner made with an AI tool (dashboard, booking, profile, billing, trip history) cut from one collage into `public/work/yogo-corporate/`. Owner asked for this page to scroll like the invitation portal page: `Story.layout: "sideways"` makes the whole page one row (StoryGallery) that pins and slides sideways, the story intro (name, description, summary, compact) filling the first screen on its own, then the screens sliding in; the next project link below it is the same as on the other story pages (owner). The cream next project card moved into `GalleryNext` for `ProjectDetail`. A first try with only the pictures in a sideways row was turned down. What the work gave is still to come from the owner. |
| 2026-12-09 | Fifth story page: YOGO taxi apps at `/projects/yogo-apps` (owner's account: bug fixes and new features on the rider and driver Android apps, separate Android apps developed for the kiosk machines; Link Lanka). Six app designs the owner made with an AI tool (rider booking, rider trip, driver, kiosk, booking confirmed, stack with the technology names baked in) cut from one collage into `public/work/yogo-apps/`; sideways layout like the corporate portal, as the screens are tall. What the work gave is still to come from the owner. |
| 2026-12-09 | Sixth story page: YOGO on Huawei at `/projects/yogo-huawei` (owner's account: porting the YOGO Android apps from Google's services to Huawei Mobile Services, with a remote developer in India; Link Lanka). Two illustrations from the owner (services moving between phones, remote collaboration) in `public/work/yogo-huawei/`, sideways layout; pictures in a sideways story row are now capped at the screen's width less 8rem, for wide scenes. What the work gave is still to come from the owner. |
| 2026-12-09 | Seventh story page: CL Express at `/projects/cl-express` (owner's account: delivery service web app with live tracking, parcel tracking, SMS and live locations on a map; React Native mobile app, React front end, Spring Boot back end; mainly front ends and their design, a little back end, front ends deployed on Heroku). Heroku added to `lib/tech.ts` as a lettered tile (Simple Icons no longer carries it). Five designs from the owner (dashboard, parcel tracking, mobile app, SMS updates, stack) cut from one collage into `public/work/cl-express/`, sideways layout. |
| 2026-12-09 | Eighth story page: Nozul at `/projects/nozul`. The app could not be run here (no Xcode, no Android SDK) and was not found in either store, so the owner made App Store style screenshots with an AI tool from prompts built on the app's own screens, colours and copy (`~/Sachith/nozul-app`, the owner's commits June and July 2023). Description DRAFT from the code: owner to confirm what it is for, the client and whether it went live. Expo and Redux added to `lib/tech.ts`. Sideways layout. |
| 2026-12-09 | Ninth story page: Third Space Learning at `/projects/third-space-learning`. The owner thought there was no code, but `~/TSG/Mathshub/tsl-frontend` holds it: their 184 commits (August 2024 to February 2025) are on the Maths Hub app (search with Storyblok and Redux, explore pages, XML sitemaps, redirects, Datadog). Four screens captured from the live site mathshub.thirdspacelearning.com, framed, sideways layout, with a link to the site. Storyblok and Datadog added to `lib/tech.ts`. Dates to confirm with the owner. |
| 2026-12-09 | Tenth story page: Tutor management portal at `/projects/tutor-portal`, drafted from the owner's account and their commits in `~/TSG/ERP` (HR side: candidates, phone interviews, maths assessment through FlexiQuiz webhooks; tutors' app: journey, guidelines, availability, time off; finance: invoice calculation with tiers and incentives, invoices as PDFs with react-pdf). No screenshots exist and the internal app cannot run here, so four portal designs the owner made from prompts (candidates, assessment, availability, invoices) are in `public/work/tutor-portal/`; the real invoice template was not rendered, to keep the company's internal documents off the site. |
| 2026-12-09 | Eleventh story page: Kiddoz at `/projects/kiddoz`, drafted from the owner's commits in `~/Sachith/Kiddoz` (storefront back end in NestJS, Prisma and PostgreSQL; parts of the Next.js admin panel; May and June 2024). kiddoz.lk sits behind a Cloudflare bot check, so it was not captured automatically (no bypassing); live link on the page and the tile. Three screenshots the owner took of the live site (weekly deals, a category, sign up) in `public/work/kiddoz/`, framed, sideways layout; the empty cart shot was left out. |
| 2026-12-09 | Twelfth story page: Yardon at `/projects/yardon`, drafted from the owner's commits in `~/Sachith/yardon` (client site in Next.js, NestJS and Prisma API, React and MUI admin panel; October 2023 to January 2024). yardon.co.uk returns a server error and the API is offline; the client site run locally renders only sign in, sign up and contact, so two of those (sign in, sign up, captured) follow five designs the owner made of the screens that need the API (home, ads with filters, ad details, post a new ad, my ads; cut from one laptop mock up, labels removed). No connection was made to the client's database. Firebase added to `lib/tech.ts`. |
| 2026-12-11 | Thirteenth story page: MO Marketplace at `/projects/mo`, drafted from the owner's commits in `~/Sachith/MO/mo-be` (NestJS, Prisma, PostgreSQL back end, January to June 2024; the admin panel has no commits from them). mo.lk itself is a Shopify store, so its pages were not used; the app (App Store, released April 2024) runs on this back end, and eight of its App Store screenshots, downloaded with the owner's go ahead, are on the page (sideways) with a live link to the App Store listing. |
| 2026-12-11 | Fourteenth story page: the Deep AI Lab work, renamed AI Agent Workflow Studio at `/projects/ai-agent-workflow-studio` (owner's pick, "AI based" added; the client stays unnamed, as the owner asked earlier). Drafted from the owner's commits in the platform's Next.js web app (November 2025 to January 2026: workflow state diagrams, cases, case details and activity timeline, run history, theme); the Java services have no commits from them, so they are left off the stack. Pictures: one dashboard design the owner made, shown whole, then five panels cut from it (workflows, state diagram, cases, case details, run history) in `public/work/ai-agent-workflow-studio/`, sideways layout. |
| 2026-12-11 | Panchikawaththa moves to a story page in the sideways layout (owner: same as the AI agent workflow page), described from the owner's code in `~/Poshitha/panchichikawaththaLK`, with six designs the owner made in Panchikawaththa's own look (cream, saffron and maroon, top pill navigation; a first set looked like Facebook and was replaced), in `public/work/panchikawaththa/designs/`. The home design is the cover (home page card and projects tile). They were cut from one 1536 px image, so they are shown smaller in the row (`Shot.displaySvh`, 56svh) to stay sharp; the earlier real screens stay in the gallery data. |
| 2026-12-11 | Saranga Nanayakkara moves to a story page in the sideways layout (owner: like Panchikawaththa, fewer screenshots), described from the owner's code in `~/Poshitha/Saranga Nanayakara Photography` (table of prints hero in React Three Fiber, camera, albums, booking view). The 3D home never finished in headless Chrome, so it was captured in the owner's Chrome through Claude in Chrome (`public/work/saranga/home.jpg`) and is now the cover; the page shows three pictures: home, one album, booking. The tile matches the others with a Live site pill. |
| 2026-12-11 | Story page: Market data management system at `/projects/market-data`, from the owner's repository in `~/ZeroBeta/Training` (all 100 commits theirs, October and November 2025, a ZeroBeta training project): Spring Boot API component and core processes over Kafka, Redis cache, MySQL, React front end, SonarQube clean up. Pictures: two screen designs the owner made (latest data, consolidated data); the owner then removed the code quality screen and the architecture diagram. Kept as market data, not renamed risk management, as nothing in the code is risk management. SonarQube added to `lib/tech.ts`. |
| 2026-12-11 | The Omnistack trading web app is replaced in the project list (owner) by the crypto donation platform at `/projects/crypto-donations`, drafted from the owner's commits in `~/ZeroBeta/Projects/Donation` (frontend 207 of 208 commits, June to October 2025: donation steps, USDC payment approved and sent with wagmi and Ethers through a managed wallet, ACH bank transfer instructions, certificate, history, auth with email verification, Jest, AWS Amplify). The client is called a public media organisation until the owner confirms it may be named. wagmi, Ethers and Jest added to `lib/tech.ts`. Six designs the owner made (welcome, amount, payment method, USDC payment, thank you and certificate, my donations) in `public/work/crypto-donations/`, shown at 56svh. |
| 2026-12-11 | Story page: Canton Network wallet at `/projects/canton-wallet`, tagged Research (owner), from the owner's commits in `~/ZeroBeta/Canton` (webapp and canton-service, all theirs, January and February 2026: browser key generation, party topology and allocation, balances, pre-approved transfers, pending requests, history from ledger updates). The tile's dates move to 2026 from the commits. The `mockup` folder holds a generic "SampleWallet" design with Ethereum and Bitcoin assets, so it was not used; six designs the owner made with Canton Coin and Canton tokens only (keys, party allocated, portfolio, send with pre-approval, pending requests, history) are in `public/work/canton-wallet/`, the portfolio as cover. Express added to `lib/tech.ts`. |
| 2026-12-11 | Story page: Innovo Markets at `/projects/innovo-markets`. On this machine Innovo's code is its fund management platform (`~/ZeroBeta/Projects/parity access platform`, organisation innovo-markets-platform; the crypto donation app is another of its apps), not the certificate NFT marketplace from the career notes; the owner chose a page about the platform: investor web app (all 66 front end commits) and part of the NestJS API (59 of 165), June to October 2025. The tile moves from Energy, 2024 to now, to Fintech, 2025. Six designs the owner made (sign up, welcome, KYC, terms, explore, fund in USDC) in `public/work/innovo-markets/`, explore as cover. |
| 2026-12-11 | Innovo Markets re-described by the owner: a marketplace for carbon certificates on Ethereum, each certificate defined in a smart contract and minted, transferred and burned on chain. Smart contract tools from the platform's Hardhat project (Solidity 0.8.28, Hardhat, OpenZeppelin upgradeable contracts) added to the stack and `lib/tech.ts` (Hardhat as a lettered tile); category Climate. The six designs still show the investor flow, so new certificate screens may follow. A live link to innovomarkets.com is on the page and the tile; a capture of its landing page was tried as the first picture and removed by the owner. |
| 2026-12-11 | The Blueshift trading platform entry is replaced (owner) by ZeroBeta's latest project, the assets tokenization platform (owner's name) at `/projects/assets-tokenization`, drafted from the owner's commits in `~/ZeroBeta/Omnistack/Bond Tokenizing` (Bond Frontend: 304 commits, September to December 2026; admin and client portals in a Turborepo with MUI, TanStack Query and Zod; a few commits on the Spring Boot client API) and their work log. Zod added to `lib/tech.ts`. Six designs the owner made (tokenize, market data, audit trail, subscriptions, portfolio, earnings) in `public/work/assets-tokenization/`. |
| 2026-12-11 | The Event Invitation Portal moves to a story page in the sideways layout (owner), described from the owner's architecture and design document (v3.0) and interactive mockup in `~/Poshitha/Invitation Card Portal`; its six mockup screens stay as the pictures. The tile matches the others. Six designs the owner then made in the mockup's look (themes, editor, guest list, publish, guest unlock and personal card on phones) lead the pictures, in `public/work/invitations/designs/`; the owner then removed all the earlier mockup screens from the page, so the six designs are the pictures (the sign in screen stays as the home card and tile cover). |
| 2026-12-11 | FlexPOS moves to a story page in the sideways layout (owner), described from the owner's build in `~/Poshitha/POS Application` (405 commits, August to December 2026; api on NestJS with Fastify, Drizzle and PostgreSQL; portal and terminal in React; Turborepo). Six designs the owner made in FlexPOS's blue (till offline, split payment, Sinhala receipt, goods received sheet, Z report, all stores dashboard) are the pictures, in `public/work/flexpos-designs/` (the owner removed the earlier mockup screens). The owner then renamed it POS Application (`/projects/pos-application`) with the till design as the cover on the home card and the tile. |
| 2026-12-11 | Liquid trail and cursor quality pass (owner): every pointer sample (coalesced events) is queued and splatted along the path in the next frame, with a per frame budget, so fast strokes stay one ribbon; the liquid advances in fixed 1/60 s steps; finer grids (simulation 160, dye 768) and more pressure iterations. The project cursor is now white with a dark arrow and a soft dark edge (was accent blue), and project cards light up as a whole on hover (`.card-glow`: lift, white edge and glow, a light that follows the pointer, a sheen that sweeps once). |
| 2026-12-11 | Liquid trail restyled after the owner's screen recording of lusion.co/projects: a broad ribbon of clear gel (wider splats, thinner per splat so a stroke builds it up, lingers about two seconds, a little more swirl), drawn with an almost clear frosted inside and pastel thin film colours (a soft rainbow that turns with the slope) at its curved edges, plus a white glint. Checked in headless Chrome with software WebGL; the feel needs a look on a real GPU. |
| 2026-12-11 | Tiles on `/projects` built like the home page's Projects cards (owner): blur and rise in, phone covers on a blurred copy, kind of work (or company and category) with the status under the picture, the name in the larger size rolling letter by letter on hover; years pill, chips, live link, stack, search, filter and sort all kept. |
| 2026-12-11 | Home page Projects (owner): the invitation portal moves to the archive; eight projects now, the newest and the live ones: assets tokenization, POS application, MO Marketplace, Third Space Learning, Innovo Markets, Kiddoz, Saranga Nanayakkara, Panchikawaththa. The "See all projects" button's dot and fill are white (was accent blue into cream). |
