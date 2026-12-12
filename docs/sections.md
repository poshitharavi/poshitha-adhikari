# Website sections

The landing page is one scrolling page. This doc lists every section, in order, with its job and content. **Update it whenever a section is added, removed, reordered or finished.**

## Who the site is for

| Audience | What they need | What we want them to do |
|---|---|---|
| **Recruiters (primary)** | Fast proof of senior level skill: work, experience, stack | **Contact Poshitha about a job** (email, LinkedIn, CV) |
| Anyone viewing the profile | Understand Poshitha professionally **and** as a person | Remember Poshitha beyond the CV |

**Principles for the flow**
- Proof comes early. Recruiters skim, so work and experience sit high on the page.
- Contact is always within reach (CV download and contact link), not only at the bottom.
- The personal side ("Beyond the code") comes after the proof and before contact, so it is the last impression.
- The visual theme ("Building my own legacy": discipline, long-term craft) runs through every section. See `website/DESIGN_SYSTEM.md`.

## Section order

```
1. Hero             photo + headline           (owner redesigning)
2. About            who I am, how I work
3. Work             3–6 selected projects       ← main proof for recruiters
4. Experience       timeline of roles
5. Skills           grouped stack
6. Beyond the code  hobbies and activities      ← lifestyle side
7. Principles       poster style quotes / tagline moment
8. Contact          email · CV · links
   Footer
```

## Sections in detail

### 1. Hero
- **Job:** who Poshitha is and the mood of the site, in five seconds.
- **Content:** full screen photo (art directed desktop / mobile), headline in the signature composition (script word over display headline).
- **Status:** built. Multilingual welcome: a cursor types "Hello," and "I'm a senior full stack engineer based in Sri Lanka!", then "Scroll down" types itself at the bottom (owner asked for it as a typed instruction), then the greeting cycles through Sinhala, Tamil and other languages while the last word rolls in accent blue: "I'm a senior full stack engineer / turning ideas into products." then web apps, mobile apps, clean APIs, live systems (`site.hero.lead`, `site.hero.words`). Owner wants short terms, not long skill sentences, and nothing that ties them to one industry or place. No location in the hero: the owner felt "based in Sri Lanka" read as tied to Sri Lanka (location stays in About facts). Section links sit on the wall at the top (transparent, scroll away with the hero); typed "Scroll down" hint at the bottom; every section below is a placeholder until built. No header or CV button (owner removed it); CV download to come back in Contact. No contact button or side quotes (owner removed them). Facts come from the owner's career history. Don't change it without the owner.

### 1b. Scroll story (Hero → About)
- **Job:** show the working life in a few seconds: he opens the laptop, then works from a café, the tea hills, a night office and the beach, and lands back at the wall.
- **How:** the first scroll from the hero plays it by itself (about 1.2 s: the `ms` timings played at `speed` 2.2, so the laptop opens in about 0.55 s and each place flashes for about 0.08 s, then About slides up). Scrolling up from the top of About rewinds it to the hero at the same pace. Extra scrolling is ignored while it plays; nav links skip it. Timing per part (`ms`) in `website/src/data/story.ts`; how the media was made: `design-references/scroll-video/`.
- **Status:** built. **Needs from owner:** click and ambient sound files (then a sound toggle, off by default).

### 2. About
- **Layout:** printed on the wall over the pinned typing loop, no panel (owner removed the frosted panel), laid out after romancaseres.cloud's about (owner's pick, 2026-12-07). Desktop: heading, a lead paragraph and two smaller supporting paragraphs left; on the right the stack by group, laid out like a full stack system: Frontend and Mobile (client side) left, Backend and Data (server side) right, Cloud and tools across the bottom; each group an Anton name over a dashed rule, its tools in a column as logo plus mono label, lighting up one after another (owner turned down a sentence version and asked for groups presented clearly, 2026-12-08); the middle kept clear for the person. Phones: heading on the wall above the person, then text and the stack (same two columns) on a cream sheet that slides up. Work then covers it as a layer.
- **Job:** the person behind the work: why Poshitha builds, how they think, what kind of engineer they are.
- **Content:** short story (3–5 sentences), current role and location, optional portrait.
- **Status:** draft built (`website/src/components/sections/about.tsx`, copy in `site.about`): script "Meet" over "Poshitha" (the name shows nowhere else on the page; was "Building / products end to end"), the owner's third person story split into a lead and two supporting paragraphs (same words as before), and the stack by group (`site.about.skills`). The four quick facts were dropped for the stack (the story already says them). **Needs from owner:** approve the wording, the heading, the Zerobeta title and the tools in the stack (drafted from the career history).

### 3. Work (selected projects)
- **Job:** the strongest proof of senior level ability.
- **Content:** 3–6 projects. Each: name, the problem, Poshitha's role, stack, the outcome (measurable where possible), links (live, repo, case study).
- **Layout:** card grid after lusion.co/projects (owner's pick, 2026-12-07, replacing the poster stack): giant "Work" with the count and an arrow, then a two column grid of rounded cards (picture, tag line, status, name with a letter roll on hover). No video. Work arrives as a layer: it rises over About while About stays put and dissolves and the typing loop darkens, widening to full width as it covers (the cover; owner wanted About to vanish and Work to cover it little by little, not both scrolling up). Motion and colour follow the ORYZO notes (`design-references/refero/oryzo-ai.md`): warm near black, cream type, blur in, dashed hairlines. Moving the mouse over Work stirs a warm smoke trail behind the cards, after the fluid trail on lusion.co/projects (owner sent a screen recording, 2026-12-08); mouse only, off under reduced motion. The whole page scrolls with Lenis inertia. Each card opens a project page (`/work/<slug>`, after Lusion's project pages): intro, then the screens sliding sideways as you scroll, then the next project. Renamed from Work to Projects (owner, 2026-12-08): heading, eyebrow, nav and `#projects`. A "See all projects" button (`DotButton`, after Lusion's: the dot swells and fills the pill) opens the all projects page at `/projects`: all 23 projects (company work from 2018 to ZeroBeta, plus side projects) as tiles (placeholder pictures for now) to search, filter and sort, with team work and agile sprints marked (owner asked to highlight them); project pages moved to `/projects/<slug>`.
- **Status:** built with four sample projects (`website/src/components/sections/work.tsx`, `work-card.tsx`, project pages in `project-detail.tsx` and `app/work/[slug]/page.tsx`, copy in `website/src/data/work.ts`, screens in `website/public/work/`): FlexPOS (in build), Saranga Nanayakkara Photography (live), Panchikawaththa (live), Event Invitation Portal (in design), all from the owner's project docs, repos and live sites. **Needs from owner:** the final project list (professional work such as Innovo Markets needs screens the owner can share), wording, Saranga's OK to feature his site, and the all work page.

### 4. Experience
- **Job:** show career progression and the companies behind it.
- **Content:** timeline of roles: company, title, dates, one or two results per role.
- **Status:** built (2026-12-11) as a record after landonorris.com's results table: `components/sections/experience.tsx`, `components/experience-record.tsx`, data `data/experience.ts`. **Needs from owner:** a photo per workplace (placeholders now), the ZeroBeta title, years to confirm.

### 5. Skills
- **Job:** market Poshitha beyond programming (owner, 2026-12-11): the skills a recruiter looks for, each proven in real work.
- **Content:** fourteen skills (Full stack, Communication, Requirements, Problem solving, System design, Product thinking, UI and UX, Teamwork, Remote work, Mentoring, Ownership, DevOps, Business sense, Fast learner), each with a kind, a few words, a picture from the project pages and one short example linking to its project (owner: keep it short, too many words distract). Heading: "More than code" in script over "Skills". The tool stack lives in About.
- **Layout:** a word wall (owner's pick over a sideways strip, a poster per skill or an orbit): every skill in Anton filling the screen, lighting up as it scrolls in; pointing at a word sweeps the white marker across it and a card with its examples follows the pointer; clicking or tapping pins the card at the bottom of the screen with links. Inside the Projects sheet like Experience.
- **Status:** draft built (`components/sections/skills.tsx`, `components/skill-wall.tsx`, data `data/skills.ts`). **Needs from owner:** review every line; a real example for Mentoring (only the senior title is known, marked TODO).

### 6. Beyond the code
- **Job:** the lifestyle side: who Poshitha is outside development.
- **Content:** hobbies and activities, each with a short line and ideally a photo.
- **Layout:** "Off the desk" in script over "AFK" (owner's titles). The hobby line icons flick one after another above the heading (after landonorris.com's personal projects heading, owner's screen recording), and the hobbies sit in a deck of photo cards that fans open as the section comes in; pointing at, focusing or tapping a card lifts it and shows its line below. Phones: a two column grid with the lines under the photos. Inside the Projects sheet like Experience and Skills.
- **Content:** the owner's hobbies (2026-12-11): football, badminton, gym, travel and hiking, bikes, dogs, gaming, Marvel's Multiverse Saga (named in words only, no logos or characters).
- **Status:** draft built (`components/sections/beyond.tsx`, `components/afk-deck.tsx`, `components/afk-icons.tsx`, data `data/beyond.ts`). **Needs from owner:** a photo per hobby (placeholders now), the lines, and any personal facts (club, places, bike, dog's name, games, favourite film).

### 7. Principles
- **Job:** give the page character and carry the poster theme. Also serves as the large tagline moment required by the design rules (words light up one by one on scroll).
- **Content:** poster style quotes and one big statement.
- **Status:** not started. **Needs from owner:** final wording.

### 8. Contact
- **Job:** turn interest into a message.
- **Content:** one clear call to action, email, LinkedIn, GitHub, CV download.
- **Layout:** "Let's / Talk". A business card in the site's poster style that flips in 3D (owner's pick over a boarding pass or plain rows): the front on cream with the name in Anton under "Let's talk" in script, the role, the place and the local time; the back on black with email, mobile and WhatsApp (once the owner gives a number), where, and the social profiles. It peeks once when it comes into view; "Save contact" downloads a vCard for a phone's address book. Beside it, Email, LinkedIn, GitHub and the CV as rows with Experience's white marker. City and country only, never a street address (owner).
- **Status:** built (`components/sections/contact.tsx`, `components/contact-card.tsx`, copy in `site.contact`, `site.phone`). **Needs from owner:** the mobile number to publish and the city; a new CV without the referees' details.

### Footer
- Name, links repeated, copyright. Privacy note if any analytics are added.
- **Status:** built (`components/site-footer.tsx`, on every page), after yourcreative.com.au: blue panel, lead line, email, CV, LinkedIn and GitHub (from the CV), a "Say hello" email call to action, the sections, copyright and the name as a wordmark. Copy in `site.footer`.

## Not included (for now)

| Section | Why not | Revisit if |
|---|---|---|
| Testimonials | No quotes yet; never invent them | Real quotes from managers or clients exist |
| Numbers / stats | No confirmed figures | Owner provides real numbers |
| Writing / talks | Not mentioned | Owner blogs, speaks or maintains open source |
| Services / pricing | Goal is a job, not freelance | Owner wants contract work |
