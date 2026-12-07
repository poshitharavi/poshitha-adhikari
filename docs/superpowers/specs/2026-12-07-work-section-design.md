# Work section: the poster stack

**Date:** 2026-12-07 · **Status:** awaiting the owner's approval · **Size:** one section (small change)

## Intent

Work is the main proof for recruiters (`docs/sections.md`, section 3). The owner wants it cinematic but **without video**: the scroll story ends at About, and Work is printed on paper. It shows four sample projects for now. A separate page with all work comes later and is not part of this change.

## Goals, non goals, anti goals

- **Goals:** each project gets one full screen poster in the "Building my own legacy" style. From each poster a recruiter can read the name, what it is, the role, the stack, the status and a link without clicking anything. Smooth on phones, respects reduced motion.
- **Non goals:** the all work page, case study pages, final project choice and wording (the owner curates later; everything lives in `src/data/work.ts`).
- **Anti goals:** taking over the scroll or pinning a timeline (what the owner wants to move away from). Invented facts: every line comes from the project docs, repos or live sites. Other people's private data in screenshots.

## Approaches

| Approach | Trade off | Outcome |
|---|---|---|
| **Poster stack** | Most cinematic and on brand; about four screens of scrolling; needs one strong image per project | **Picked by the owner** |
| Hover index | Quickest to skim; less cinematic; the preview only shows on hover | Not picked |
| Sticky split | Most detail per project; denser and more corporate; needs the most copy | Not picked |
| Horizontal film strip | Another pinned scroll takeover | Dropped before asking |

## Design

**Opening (moving away from the film).** Work starts as a cream sheet with rounded top corners that slides up over the last 96px of the pinned typing loop (About's bottom padding, so nothing in About is covered). From there the page is plain paper; nothing in Work uses video.

**Header.** Eyebrow `02 · Work`. Heading in the signature composition: script "Selected" over display "Work". One line: "Four recent projects, each owned end to end: two live, one in build and one in design."

**Posters.**
- Each poster is one screen tall (the viewport minus margins), `rounded-3xl`, a flat tone from the palette (no gradients), alternating light and dark.
- Posters are `position: sticky`, so the next one slides up over the one before. The covered poster shrinks to about 0.94 and dims a little while it is covered: a CSS scroll driven animation where the browser supports it, nothing elsewhere, off under reduced motion. No JavaScript scroll listener.
- Composition: number, year and status at the top. A copper script genre word over a giant Anton project name. The product screenshot overlaps the name (name behind, product in front, the same trick as the hero). At the bottom: a one or two sentence summary, Role, Stack, and a link pill when there is a public link.
- Phones: same order, each poster still fits one screen and the screenshot area flexes. Very short landscape screens drop the sticky and simply stack.

**Content** (drafts from the docs, repos and live sites; order as listed):

| # | Project | Script | Status | Summary | Role | Stack | Link |
|---|---|---|---|---|---|---|---|
| 01 | FlexPOS | Retail | In build | Point of sale and back office for businesses with up to fifty stores. Keeps selling with no internet, in English, Sinhala and Tamil down to the printed receipt. | Sole engineer: spec, design and build | React PWA, NestJS on Fastify, PostgreSQL, Drizzle, Turborepo | none yet |
| 02 | Saranga Nanayakkara Photography | Photography | Live | A commercial photographer's portfolio told as a 3D scroll story, with albums and booking. Client logins and an admin portal come next. | Design and build | Next.js, React Three Fiber, GSAP, Lenis, Vercel | sarangananayakkara.com |
| 03 | Panchikawaththa | Community | Live | Sri Lanka's social platform: post anything, join groups, message people, buy and sell. | Sole engineer | Next.js, NestJS, Prisma, PostgreSQL, AWS S3 | pnchikawatta.com |
| 04 | Event Invitation Portal | Weddings | In design | Wedding invitations where every guest unlocks a card addressed to them with their phone number, built for 5,000 guests opening it within an hour. | Architecture and product design | Next.js, NestJS, MongoDB, Redis, Cloudflare R2 | none |

**Images.** Captured with headless Chrome at 2× from the owner's own work and stored in `public/work/`: FlexPOS from the portal dashboard mockup, Invitation Portal from its UI mockup, Saranga and Panchikawaththa from the live sites (Panchikawaththa from a page without other people's personal posts, or with them blurred). Served through `next/image` with `sizes`; alt text describes the screen.

**All work.** A closing "All work" pill under the stack, shown disabled ("coming soon") until the separate page exists, so there is no dead link.

**Code.**
- `src/data/work.ts`: section copy plus a typed project list (`slug`, `name`, `script`, `year`, `status`, `summary`, `role`, `stack`, `href`, `image`, `tone`).
- `src/components/sections/work.tsx` (server component): header, poster list, closing pill.
- `src/components/project-poster.tsx` (server component), with the stacking CSS in `globals.css`.
- Reuse `InView` / `data-rise` for entrances and `PillButton` for links (it gains a disabled state).
- Docs in the same change: `docs/sections.md`, `AGENTS.md` (status and decision log), `website/DESIGN_SYSTEM.md` and `/style-guide`.

## Left to the builder

The exact tone per poster, screenshot crops, type sizes within the scale, and keyboard focus inside a covered poster (it must stay reachable and visible).

## Open for the owner

- The Saranga screenshot shows Saranga's photos. It is his public live site, but confirm he is happy to be featured.
- Wording, roles and order are drafts.
