// Work section: four sample projects shown as stacked posters (docs/sections.md, section 3).
// DRAFT: facts from each project's docs, repo and live site (2026-12-07). The owner curates the
// final list later; a separate page with all work comes after. Screens live in public/work/.

export type ProjectStatus = "Live" | "In build" | "In design";

/** Poster colour. Dark tones carry light screenshots, light tones dark ones. */
export type PosterTone = "ink" | "espresso" | "cream" | "sand";

export type Project = {
  readonly slug: string;
  /** Full name: the poster's heading for screen readers and the image alt context. */
  readonly name: string;
  /** The big display title, one entry per line. */
  readonly title: readonly string[];
  /** Script genre word layered over the title. */
  readonly script: string;
  readonly year: string;
  readonly status: ProjectStatus;
  readonly summary: string;
  readonly role: string;
  readonly stack: readonly string[];
  /** Public link, when there is one. */
  readonly link?: { readonly href: string; readonly label: string };
  /** Captured at 2×. Taller than wide means a phone screen. */
  readonly image: { readonly src: string; readonly width: number; readonly height: number; readonly alt: string };
  readonly tone: PosterTone;
};

export const work = {
  script: "Selected",
  heading: "Work",
  intro: "Four recent projects, each owned end to end: two live, one in build and one in design.",

  projects: [
    {
      slug: "flexpos",
      name: "FlexPOS",
      title: ["FlexPOS"],
      script: "Retail",
      year: "2026",
      status: "In build",
      summary:
        "Point of sale and back office for a business with up to fifty stores. It keeps selling with no internet, in English, Sinhala and Tamil down to the printed receipt.",
      role: "Sole engineer: spec, design and build",
      stack: ["React", "NestJS", "PostgreSQL", "Drizzle", "PWA"],
      image: {
        src: "/work/flexpos.jpg",
        width: 2400,
        height: 1500,
        alt: "FlexPOS back office dashboard: today's sales across three stores, the terminals selling and the latest bills.",
      },
      tone: "ink",
    },
    {
      slug: "saranga",
      name: "Saranga Nanayakkara Photography",
      title: ["Saranga", "Nanayakkara"],
      script: "Photography",
      year: "2026",
      status: "Live",
      summary:
        "A commercial photographer's portfolio told as a 3D scroll story, with albums and booking. Client logins and an admin portal come next.",
      role: "Freelance: design and build",
      stack: ["Next.js", "React Three Fiber", "GSAP", "Vercel"],
      link: { href: "https://www.sarangananayakkara.com", label: "Visit site" },
      image: {
        src: "/work/saranga.jpg",
        width: 2400,
        height: 1500,
        alt: "The albums page of Saranga Nanayakkara's site: “The keepers.” beside a sunset portrait and magazine covers.",
      },
      tone: "cream",
    },
    {
      slug: "panchikawaththa",
      name: "Panchikawaththa",
      title: ["Panchikawaththa"],
      script: "Community",
      year: "2026",
      status: "Live",
      summary: "Sri Lanka's social platform: post anything, join groups, message people, buy and sell.",
      role: "Sole engineer",
      stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "AWS S3"],
      link: { href: "https://pnchikawatta.com", label: "Visit site" },
      image: {
        src: "/work/panchikawaththa.jpg",
        width: 780,
        height: 1688,
        alt: "Panchikawaththa's feed on a phone, with posts of a computer part and an off road truck. Names are blurred.",
      },
      tone: "espresso",
    },
    {
      slug: "invitation-portal",
      name: "Event Invitation Portal",
      title: ["Invitation", "Portal"],
      script: "Weddings",
      year: "2026",
      status: "In design",
      summary:
        "Wedding invitations where every guest unlocks a card addressed to them with their phone number, built for 5,000 guests opening it within an hour.",
      role: "Architecture and product design",
      stack: ["Next.js", "NestJS", "MongoDB", "Redis"],
      image: {
        src: "/work/invitations.jpg",
        width: 2400,
        height: 1500,
        alt: "The Invitation Portal sign in screen beside a sample card reserved for one guest.",
      },
      tone: "sand",
    },
  ] satisfies readonly Project[],

  // The separate page with all work is not built yet: no href renders the pill disabled.
  allWork: { label: "All work", href: null as string | null, note: "The full list is on its way." },
} as const;
