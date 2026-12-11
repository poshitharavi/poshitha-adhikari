// Every project, for the all projects page (/projects): company work and side projects.
// DRAFT: facts from the owner's career story (2026-11-25) and, for side projects, the dates of
// their repos on this machine. The owner OK'd naming employers and clients (2026-12-08); only
// what the owner told us is described, no confidential detail or numbers. Owner to review.
// The four projects with screens also have a card on the home page and a page (data/work.ts).

import type { Tech } from "@/lib/tech";

export type ProjectKind = "Company" | "Side project";

export type ProjectEntry = {
  readonly id: string;
  readonly name: string;
  /** Who it was built at or for. */
  readonly org: string;
  /** Hide the "org · category" line on the tile (owner's choice); both still match a search. */
  readonly hideOrg?: boolean;
  readonly kind: ProjectKind;
  readonly category: string;
  readonly from: number;
  /** Last year worked on; null while it is still going. */
  readonly to: number | null;
  /** One line on what it is; left out where the owner wants only the stack shown. */
  readonly summary?: string;
  readonly stack: readonly Tech[];
  /** How the work was done: in a team (and with whom), or alone. */
  readonly team?: string;
  /** Done as an internship (shown as a chip). */
  readonly internship?: boolean;
  /** Other chips about the product itself, such as "AI based". */
  readonly chips?: readonly string[];
  /** Planned and shipped in agile sprints. */
  readonly sprints?: boolean;
  /** The project's own page on this site. */
  readonly href?: string;
  /** The live product, linked from the tile as well as from the project's page. */
  readonly live?: { readonly href: string; readonly label: string };
};

/** Tools that also count other stack entries: "AWS" covers "AWS S3", "Three.js" its React renderer. */
const ALSO: Record<string, readonly string[]> = { AWS: ["AWS S3"], "Three.js": ["React Three Fiber"] };

/** Whether a project's stack used a tool (About's stack links to the projects that did). */
export const usesTech = (stack: readonly string[], tech: string) =>
  stack.includes(tech) || (ALSO[tech] ?? []).some((t) => stack.includes(t));

/** The tile's picture: the project's real cover, or a placeholder until there are screens. */
export type TileImage = { readonly src: string; readonly width: number; readonly height: number; readonly placeholder: boolean };

/**
 * PLACEHOLDER (owner, 2026-12-08: "random images for now"): a fixed random photo per project from
 * picsum.photos, in plain colour. Replace with real screens as they come.
 */
export const placeholderImage = (id: string): TileImage => ({
  src: `https://picsum.photos/seed/${id}/1200/750`,
  width: 1200,
  height: 750,
  placeholder: true,
});

export const projectIndex = {
  eyebrow: "All projects",
  intro:
    "Company work built with my teams, planned and shipped in agile sprints, and side projects owned end to end.",
  entries: [
    // ZeroBeta (2024 to now): fintech and blockchain.
    {
      id: "assets-tokenization",
      name: "Assets tokenization platform",
      org: "ZeroBeta",
      kind: "Company",
      category: "Tokenization",
      from: 2026,
      to: null,
      hideOrg: true,
      stack: ["Next.js", "TypeScript", "Turborepo", "MUI", "Spring Boot"],
      team: "Engineering team",
      sprints: true,
      href: "/projects/assets-tokenization",
    },
    {
      id: "innovo-markets",
      name: "Innovo Markets",
      org: "ZeroBeta",
      kind: "Company",
      category: "Climate",
      from: 2025,
      to: 2025,
      hideOrg: true,
      stack: ["Ethereum", "Solidity", "Hardhat", "OpenZeppelin", "Next.js", "NestJS"],
      team: "Engineering team",
      sprints: true,
      href: "/projects/innovo-markets",
      live: { href: "https://www.innovomarkets.com", label: "Live site" },
    },
    {
      id: "canton-wallet",
      name: "Canton Network wallet",
      org: "ZeroBeta",
      kind: "Company",
      category: "Blockchain",
      from: 2026,
      to: 2026,
      hideOrg: true,
      chips: ["Research"],
      stack: ["Next.js", "TypeScript", "Node.js", "Express"],
      team: "Engineering team",
      sprints: true,
      href: "/projects/canton-wallet",
    },
    {
      id: "crypto-donations",
      name: "Crypto donation platform",
      org: "ZeroBeta",
      kind: "Company",
      category: "Fintech",
      from: 2025,
      to: 2025,
      hideOrg: true,
      stack: ["Next.js", "TypeScript", "wagmi", "Ethers"],
      team: "Engineering team",
      href: "/projects/crypto-donations",
    },
    {
      id: "market-data",
      name: "Market data management system",
      org: "ZeroBeta",
      kind: "Company",
      category: "Fintech",
      from: 2024,
      to: null,
      hideOrg: true,
      stack: ["Java", "Spring Boot", "Kafka", "Redis", "MySQL", "React"],
      team: "Engineering team",
      sprints: true,
      href: "/projects/market-data",
    },

    // Third Space Global (2021 to 2024): edtech, fully remote agile.
    {
      id: "tutor-portal",
      name: "Tutor management portal",
      org: "Third Space Global",
      kind: "Company",
      category: "Edtech",
      from: 2021,
      to: 2024,
      hideOrg: true,
      stack: ["React", "MUI", "NestJS", "TypeScript", "Nx", "AWS S3", "Docker"],
      team: "Fully remote team",
      sprints: true,
      href: "/projects/tutor-portal",
    },
    {
      id: "third-space-learning",
      name: "Maths tutoring portal",
      org: "Third Space Global",
      kind: "Company",
      category: "Edtech",
      from: 2021,
      to: 2024,
      hideOrg: true,
      stack: ["Next.js", "React", "TypeScript", "Redux", "Storyblok", "Datadog"],
      team: "With the London team",
      sprints: true,
      href: "/projects/third-space-learning",
      live: { href: "https://thirdspacelearning.com/", label: "Live site" },
    },

    // Link Lanka (2019 to 2021).
    {
      id: "yogo-apps",
      name: "YOGO taxi apps",
      org: "Link Lanka",
      kind: "Company",
      category: "Mobility",
      from: 2019,
      to: 2021,
      hideOrg: true,
      stack: ["Android", "Java", "Spring Boot", "Google Maps", "MySQL"],
      team: "Product team",
      href: "/projects/yogo-apps",
    },
    {
      id: "yogo-corporate",
      name: "YOGO corporate portal",
      org: "Link Lanka",
      kind: "Company",
      category: "Mobility",
      from: 2019,
      to: 2021,
      hideOrg: true,
      stack: ["React", "Spring Boot", "Bootstrap", "MySQL"],
      team: "Product team",
      href: "/projects/yogo-corporate",
    },
    {
      id: "yogo-huawei",
      name: "YOGO on Huawei",
      org: "Link Lanka",
      kind: "Company",
      category: "Mobility",
      from: 2020,
      to: 2021,
      hideOrg: true,
      stack: ["Android", "Java", "Google Maps", "Huawei HMS"],
      href: "/projects/yogo-huawei",
    },

    // Early years (2018).
    {
      id: "gb-garments",
      name: "Warehouse management",
      org: "GB Garments, at Zeropoint",
      kind: "Company",
      category: "Logistics",
      from: 2018,
      to: 2018,
      stack: ["Java", "Spring Boot", "JSP", "Android", "MySQL"],
      internship: true,
      hideOrg: true,
      href: "/projects/gb-garments",
    },
    {
      id: "seylan-mail",
      name: "Mail and transport management",
      org: "Seylan Bank, at Apps Technologies",
      kind: "Company",
      category: "Banking",
      from: 2018,
      to: 2018,
      stack: ["CodeIgniter", "PHP", "Bootstrap", "MySQL"],
      team: "Solo",
      internship: true,
      hideOrg: true,
      href: "/projects/seylan-mail",
    },
    {
      id: "sed",
      name: "SED web system",
      org: "Apps Technologies, at Belvantage",
      kind: "Company",
      category: "Government",
      from: 2018,
      to: 2018,
      stack: ["Laravel", "PHP", "MySQL", "Bootstrap", "jQuery"],
      internship: true,
      hideOrg: true,
      href: "/projects/sed",
    },

    // Side projects.
    {
      id: "pos-application",
      name: "POS Application",
      org: "Side project",
      kind: "Side project",
      category: "Retail",
      from: 2026,
      to: null,
      hideOrg: true,
      stack: ["React", "NestJS", "PostgreSQL", "Drizzle", "PWA"],
      team: "Solo",
      href: "/projects/pos-application",
    },
    {
      id: "saranga",
      name: "Saranga Nanayakkara Photography",
      org: "Freelance",
      kind: "Side project",
      category: "Photography",
      from: 2026,
      to: 2026,
      hideOrg: true,
      stack: ["Next.js", "React Three Fiber", "Three.js", "GSAP", "Vercel"],
      team: "Solo",
      href: "/projects/saranga",
      live: { href: "https://www.sarangananayakkara.com", label: "Live site" },
    },
    {
      id: "panchikawaththa",
      name: "Panchikawaththa",
      org: "Side project",
      kind: "Side project",
      category: "Community",
      from: 2026,
      to: 2026,
      hideOrg: true,
      stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "AWS S3"],
      team: "Solo",
      href: "/projects/panchikawaththa",
      live: { href: "https://pnchikawatta.com", label: "Live site" },
    },
    {
      id: "invitations",
      name: "Event Invitation Portal",
      org: "Side project",
      kind: "Side project",
      category: "Weddings",
      from: 2026,
      to: null,
      hideOrg: true,
      stack: ["Next.js", "NestJS", "MongoDB", "Redis"],
      team: "Solo",
      href: "/projects/invitation-portal",
    },
    {
      id: "deep-ai-lab",
      name: "AI Agent Workflow Studio",
      org: "Freelance",
      kind: "Side project",
      category: "AI",
      from: 2025,
      to: 2026,
      hideOrg: true,
      chips: ["AI based"],
      stack: ["Next.js", "React", "TypeScript", "MUI"],
      href: "/projects/ai-agent-workflow-studio",
    },
    {
      id: "mo",
      name: "MO Marketplace",
      org: "Freelance",
      kind: "Side project",
      category: "Marketplace",
      from: 2024,
      to: 2024,
      hideOrg: true,
      stack: ["NestJS", "Prisma", "PostgreSQL", "Firebase", "AWS S3"],
      href: "/projects/mo",
      live: { href: "https://apps.apple.com/lk/app/mo-marketplace/id6479510350", label: "App Store" },
    },
    {
      id: "kiddoz",
      name: "Kiddoz",
      org: "Freelance",
      kind: "Side project",
      category: "E-commerce",
      from: 2022,
      to: 2024,
      hideOrg: true,
      stack: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "MUI"],
      href: "/projects/kiddoz",
      live: { href: "https://kiddoz.lk", label: "Live site" },
    },
    {
      id: "yardon",
      name: "Yardon",
      org: "Freelance",
      kind: "Side project",
      category: "Web app",
      from: 2023,
      to: 2024,
      hideOrg: true,
      stack: ["Next.js", "NestJS", "Prisma", "React", "MUI", "Firebase"],
      href: "/projects/yardon",
    },
    {
      id: "nozul",
      name: "Nozul",
      org: "Freelance",
      kind: "Side project",
      category: "Mobile",
      from: 2023,
      to: 2023,
      hideOrg: true,
      stack: ["React Native", "TypeScript", "Expo", "Redux"],
      href: "/projects/nozul",
    },
    {
      id: "cl-express",
      name: "CL Express",
      org: "Freelance",
      kind: "Side project",
      category: "Logistics",
      from: 2022,
      to: 2023,
      hideOrg: true,
      stack: ["React", "React Native", "MUI", "Spring Boot", "Heroku"],
      href: "/projects/cl-express",
    },
  ] satisfies readonly ProjectEntry[],
};
