# Work section (poster stack) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Work placeholder with four sticky "poster" cards that stack as you scroll, opened by a cream sheet that ends the scroll story's film.

**Architecture:** Server components only (`work.tsx`, `project-poster.tsx`), content in `src/data/work.ts`, stacking with `position: sticky` and the recede effect as a CSS scroll driven animation in `globals.css` (progressive enhancement, no JS scroll listener). Screenshots captured once with headless Chrome over the DevTools protocol, optimised with sharp into `public/work/`.

**Tech Stack:** Next.js 16.4 (App Router), React 19.3, Tailwind 4.3, sharp 0.35 (already in node_modules), Chrome headless, Node 22 (global `WebSocket`).

**Spec:** `docs/superpowers/specs/2026-12-07-work-section-design.md`

## Global Constraints

- Copy: no hyphens inside sentences, sentence case, no invented facts (only docs, repos, live sites).
- Type: only `globals.css` text styles; sizes on Tailwind scale steps; no hex values in components.
- Spacing: Tailwind steps 0, 0.5, 1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24 only.
- Motion: `ease-out-expo`, transform and opacity only, reduced motion = no movement.
- Backgrounds flat (no gradients). Copper only on light surfaces (contrast).
- No dead links: a missing href renders a disabled control.
- Done = `npm run build` and `npm run lint` pass, plus screenshots at 1440×900 and 390×844 checked.
- No git commits unless the owner asks (repo rule); the plan's checkpoints are verification, not commits.
- Project has no test runner; verification is build, lint and rendered screenshots (adding a test framework for one static section is out of scope).

## Review Focus

1. 390px phone: the longest title ("Panchikawaththa") must not overflow the poster; each poster fits one screen. Check: screenshot at 390×844 of every poster.
2. Short landscape screens (height ≤ 544px): sticky off, posters stack in flow, nothing clipped. Check: screenshot at 844×390.
3. Keyboard focus on a link inside a covered poster must be visible (poster comes to the front). Check: `:focus-within` raises the slot.
4. Browsers without scroll driven animations (Firefox): posters still stack, no stuck transforms. Check: the recede CSS sits inside `@supports (animation-timeline: view())`.
5. Nav link `#work` lands on the header and the About text is never covered by the sheet's 96px overlap. Check: screenshot right after jumping to `#work` and at the About/Work seam.

---

### Task 1: Project screenshots

**Files:**
- Create: `/private/tmp/claude-502/s/048778706794/scratchpad/capture.mjs` (throwaway tool, not shipped)
- Create: `website/public/work/flexpos.jpg`, `saranga.jpg`, `panchikawaththa.jpg`, `invitations.jpg`

**Interfaces:**
- Produces: four JPEGs at 2× and their pixel sizes, used by Task 2's `image.width/height`.

- [ ] **Step 1:** `capture.mjs <url> <out.png> <width> <height> [waitMs] [js]`: launch Chrome with `--remote-debugging-port`, open a target, `Emulation.setDeviceMetricsOverride` (dpr 2), `Page.navigate`, wait for load plus `waitMs` real time, run optional `js`, `Page.captureScreenshot`.
- [ ] **Step 2:** Capture FlexPOS `Dashboard.dc.html` at 1440×900; Invitation Portal `Invite.dc.html` (choose the strongest frame); Panchikawaththa in light theme with people's names and avatars blurred via injected CSS; Saranga live site with a 30–45 s real wait (fall back to the local project's dev server if the loader still blocks).
- [ ] **Step 3:** Convert with sharp: resize to 2400px wide (phone shots 860px wide), JPEG quality 82, mozjpeg. Expected: each file under 400 KB.
- [ ] **Step 4:** Look at each JPEG; reject any with private data, empty ad boxes or loaders.

### Task 2: Content and controls

**Files:**
- Create: `website/src/data/work.ts`
- Modify: `website/src/components/ui/pill-button.tsx`

**Interfaces:**
- Produces: `type Project = { slug; name; title: readonly string[]; script; year; status: "Live" | "In build" | "In design"; summary; role; stack: readonly string[]; link?: { href; label }; image: { src; width; height; alt }; tone: "ink" | "espresso" | "cream" }` and `work = { script, heading, intro, projects, allWork: { label, href: string | null, note } }`.
- Produces: `PillButton({ href?: string | null, tone?: "dark" | "light", ... })`; no `href` renders an `aria-disabled` span at half opacity.

- [ ] **Step 1:** Write `work.ts` with the four projects and copy from the spec's Content table (FlexPOS, Saranga Nanayakkara Photography, Panchikawaththa, Event Invitation Portal; tones alternate dark and light, dark posters carry light screenshots).
- [ ] **Step 2:** Add the `href`-optional and `tone` props to `PillButton`; existing call sites unchanged.
- [ ] **Step 3:** `npx tsc --noEmit` from `website/`. Expected: no errors.

### Task 3: Poster and stacking

**Files:**
- Create: `website/src/components/project-poster.tsx`
- Modify: `website/src/app/globals.css` (text style `display-poster`, `.poster-stack` / `.poster-slot` / `.poster` / `.poster-shade` rules)

**Interfaces:**
- Consumes: `Project` from Task 2.
- Produces: `ProjectPoster({ project, index, count }: { project: Project; index: number; count: number })` returning an `<article>` (h3 = `project.name`).

- [ ] **Step 1:** `display-poster`: Anton, uppercase, lh 0.85; 48px, 60px from 640px, 96px from 1024px, 128px from 1280px. Titles with a word over 13 letters step down one size below 640px.
- [ ] **Step 2:** Slot: sticky `top-6`, height `calc(100svh - 3rem)`, gap `24px` (`mb-6`); later slots paint over earlier ones; `:focus-within` raises the slot. Short screens (`max-height: 34rem`): static, auto height.
- [ ] **Step 3:** Recede, inside `@media (prefers-reduced-motion: no-preference)` and `@supports (animation-timeline: view())`: the list is `view-timeline: --poster-stack`; poster `i` scales to 0.92 (origin top) and its shade goes to 0.4 opacity over `animation-range: contain max(0px, calc(i * (100svh - 24px) - 24px)) contain calc(i * (100svh - 24px) + 100svh - 48px)`; the last poster never recedes.
- [ ] **Step 4:** Poster layout: top row number · year and status; centred script over title; screenshot centred below, pulled up to overlap the title's last line (`-mt-6`, `lg:-mt-12`), `max-h-full` so it shrinks to the space left; bottom row summary, Role, Stack, link pill. Dark tones: cream title, sand script. Cream tone: espresso title, copper script, hairline border.

### Task 4: Section, page and docs

**Files:**
- Create: `website/src/components/sections/work.tsx`
- Modify: `website/src/app/page.tsx`, `website/src/app/style-guide/page.tsx`, `website/DESIGN_SYSTEM.md`, `docs/sections.md`, `AGENTS.md`

**Interfaces:**
- Consumes: `work` (Task 2), `ProjectPoster` (Task 3), `InView`, `PillButton`.
- Produces: `Work({ index }: { index: number })`, rendered right after `<Story>` in `page.tsx`; stubs remain for the other sections.

- [ ] **Step 1:** Section: `relative z-10 -mt-24 rounded-t-3xl bg-cream`, header (eyebrow `02 · Work`, script "Selected" over display "Work", intro line) rising in with `InView`, then `<ol class="poster-stack">`, then the disabled "All work" pill with its note.
- [ ] **Step 2:** `page.tsx`: render `<Work index={2} />` after `<Story>` and skip `work` in the stub loop.
- [ ] **Step 3:** `npm run lint && npm run build` in `website/`. Expected: both pass.
- [ ] **Step 4:** Start `npm run start`, capture 1440×900 and 390×844 at: the About/Work seam, the header, each poster stuck, mid recede; and 844×390. Check against Review Focus 1–5 and fix.
- [ ] **Step 5:** Docs: `display-poster`, `ProjectPoster`, PillButton states and the poster stack motion in `DESIGN_SYSTEM.md` and `/style-guide`; Work status in `docs/sections.md`; status line and a decision log row in `AGENTS.md`.
