/**
 * Skills, "More than code": what Poshitha brings beyond programming, as a wall of skill words
 * (SkillWall). Each skill opens a small card with one real example. Kept short on purpose (owner:
 * too many words distract; Skills is a short section). The tools themselves are listed in
 * About (`site.about.skills`).
 *
 * DRAFT from the owner's career story (2026-11-25, memory `owner-career`) and the project pages:
 * every example is something the owner told us or their commits show, except where marked TODO.
 * Product thinking, UI and UX, mentoring and business sense were added by the owner (2026-12-11).
 * Owner to review every line.
 */
export type Example = {
  /** Place and year. */
  readonly where: string;
  readonly text: string;
  /** The project page it comes from. */
  readonly href?: string;
};

export type Skill = {
  readonly id: string;
  /** The kind of skill, small beside the word. */
  readonly kind: string;
  /** The word on the wall, named the way a recruiter would search for it. */
  readonly name: string;
  /** What Poshitha brings, in a few words. */
  readonly line: string;
  /** The card's picture, from the project pages. */
  readonly image: string;
  /** One example, short: where it was proven. */
  readonly example: Example;
};

export const skills = {
  script: "More than code",
  heading: "Skills",
  intro: "Proven in real work.",
  hint: { mouse: "Point at a skill", touch: "Tap a skill" },
  list: [
    {
      id: "full-stack",
      kind: "Technical",
      name: "Full stack",
      line: "The whole product, end to end.",
      image: "/work/flexpos-designs/till.jpg",
      example: { where: "POS application", text: "API, portal and till in one codebase.", href: "/projects/pos-application" },
    },
    {
      id: "communication",
      kind: "Social",
      name: "Communication",
      line: "Listens first, explains clearly.",
      image: "/work/sed/messages.jpg",
      example: { where: "SED · 2018", text: "In the client meetings from day one.", href: "/projects/sed" },
    },
    {
      id: "requirements",
      kind: "Analytical",
      name: "Requirements",
      line: "Turns needs into buildable tasks.",
      image: "/work/seylan/handover.jpg",
      example: { where: "Seylan Bank · 2018", text: "Gathered, planned and presented it alone.", href: "/projects/seylan-mail" },
    },
    {
      id: "problem-solving",
      kind: "Analytical",
      name: "Problem solving",
      line: "Makes the numbers add up.",
      image: "/work/tutor-portal/invoices.jpg",
      example: { where: "Third Space Global", text: "Tutor pay with tiers and incentives.", href: "/projects/tutor-portal" },
    },
    {
      id: "system-design",
      kind: "Analytical",
      name: "System design",
      line: "Plans the parts before the code.",
      image: "/work/market-data/latest.jpg",
      example: { where: "ZeroBeta · 2025", text: "Market data through Kafka and Redis.", href: "/projects/market-data" },
    },
    {
      id: "product",
      kind: "Product",
      name: "Product thinking",
      line: "Builds for people, not tickets.",
      image: "/work/panchikawaththa/designs/v2-home.jpg",
      example: { where: "Panchikawaththa", text: "Own social platform, idea to live.", href: "/projects/panchikawaththa" },
    },
    {
      id: "design",
      kind: "Design",
      name: "UI and UX",
      line: "Designs the screens too.",
      image: "/work/cl-express/mobile.jpg",
      example: { where: "CL Express", text: "Designed and built the web and mobile apps.", href: "/projects/cl-express" },
    },
    {
      id: "teamwork",
      kind: "Collaboration",
      name: "Teamwork",
      line: "At home in a team.",
      image: "/work/gb-garments/team.jpg",
      example: { where: "Zeropoint · 2018", text: "Six months on site, a team of three.", href: "/projects/gb-garments" },
    },
    {
      id: "remote",
      kind: "Collaboration",
      name: "Remote work",
      line: "Delivers across time zones.",
      image: "/work/yogo-huawei/remote.jpg",
      example: { where: "Third Space Global", text: "Three years remote with London." },
    },
    {
      id: "mentoring",
      kind: "Leadership",
      name: "Mentoring",
      line: "Guides developers, leads the work.",
      image: "/work/third-space-learning/home.jpg",
      // TODO(owner): a real example of leading or mentoring; only the senior title is known.
      example: { where: "Third Space Global", text: "Senior software engineer." },
    },
    {
      id: "ownership",
      kind: "Ownership",
      name: "Ownership",
      line: "From idea to live, and keeps it live.",
      image: "/work/saranga/home.jpg",
      example: { where: "Panchikawaththa", text: "Built, deployed and run end to end.", href: "/projects/panchikawaththa" },
    },
    {
      id: "devops",
      kind: "Delivery",
      name: "DevOps",
      line: "Docker, CI/CD, AWS and DNS.",
      image: "/work/assets-tokenization/market.jpg",
      example: { where: "ZeroBeta", text: "Every application on AWS." },
    },
    {
      id: "business",
      kind: "Business",
      name: "Business sense",
      line: "Learns a client's business fast.",
      image: "/work/yogo-corporate/dashboard.jpg",
      example: { where: "Since 2018", text: "Banking, taxis, edtech, retail and fintech." },
    },
    {
      id: "learning",
      kind: "Mindset",
      name: "Fast learner",
      line: "Happiest on new ground.",
      image: "/work/canton-wallet/keys.jpg",
      example: { where: "2018 to now", text: "From Laravel to smart contracts.", href: "/projects/canton-wallet" },
    },
  ],
} as const satisfies {
  script: string;
  heading: string;
  intro: string;
  hint: { mouse: string; touch: string };
  list: readonly Skill[];
};
