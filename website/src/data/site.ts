// All portfolio content lives here so copy edits never touch layout code.
// Values marked TODO still need confirmation from the owner.

export const site = {
  name: "Poshitha Adhikari",
  shortName: "Poshitha",
  role: "Senior full stack engineer",

  // Confirmed by the owner as the address to publish (2026-12-08).
  email: "raviposhitha@gmail.com",

  // Mobile for the Contact card (call, WhatsApp, saved contact), international form
  // ("+94 7X XXX XXXX"). TODO(owner): the number to publish (never the one from the CV).
  // Left empty, the mobile, WhatsApp and call lines are hidden.
  phone: "",

  // Contact section (components/sections/contact.tsx, components/contact-card.tsx). City and country
  // only, never a street address (owner, 2026-12-11).
  contact: {
    script: "Let's",
    heading: "Talk",
    intro: "Have a role or a project in mind? Flip the card, or save it straight to your phone.",
    // TODO(owner): the city (country only until then).
    place: "Sri Lanka",
    timeZone: "Asia/Colombo",
    zoneLabel: "GMT+5:30",
    cardScript: "Let's talk",
  },

  // Social links, shown in the footer's Connect row in this order (a link left empty is not
  // shown). LinkedIn and GitHub from the owner's CV; Facebook, Instagram and X from the owner.
  links: {
    linkedin: "https://www.linkedin.com/in/raviposhitha/",
    github: "https://github.com/poshitharavi",
    facebook: "https://www.facebook.com/poshitha.ravindu/",
    instagram: "https://www.instagram.com/_mr_poshitha_/",
    x: "https://x.com/poshitha96",
  },

  // Footer (components/site-footer.tsx), after yourcreative.com.au's: contact
  // details, a call to action and the name as a wordmark.
  footer: {
    cta: { label: "Say hello" },
    // Set by hand: a year computed at build time would freeze in the prerendered page anyway.
    year: 2026,
  },

  // Old CV for now; replace the file (same name) when the new one is ready.
  cv: {
    href: "/cv/poshitha-adhikari-cv.pdf",
    fileName: "Poshitha-Adhikari-CV.pdf",
    label: "Download CV",
  },

  hero: {
    // A cursor types a greeting, then the intro; the greeting then cycles through languages.
    // `label` names the language above the greeting. Add or reorder freely.
    greetings: [
      { text: "Hello", lang: "en", label: "English" },
      { text: "ආයුබෝවන්", lang: "si", label: "Sinhala · Ayubowan" },
      { text: "வணக்கம்", lang: "ta", label: "Tamil · Vanakkam" },
      { text: "Hola", lang: "es", label: "Spanish" },
      { text: "Bonjour", lang: "fr", label: "French" },
      { text: "Ciao", lang: "it", label: "Italian" },
      { text: "Hallo", lang: "de", label: "German" },
    ],
    // Typed once after the first greeting: "I'm a senior full stack engineer / turning ideas into products."
    // Then only the last word rolls (one per new greeting). Keep words short so the line never wraps.
    intro: "I'm a senior full stack engineer",
    lead: "turning ideas into",
    words: ["products.", "web apps.", "mobile apps.", "clean APIs.", "live systems."],
    // Typed at the bottom of the screen a moment after the intro, as an instruction.
    scrollHint: "Scroll down",
  },

  // DRAFT from the owner's career story (2026-11-25). Owner to confirm wording and the Zerobeta title.
  about: {
    // The name is shown nowhere else on the page (the hero only greets), so About introduces them.
    // Other headings considered: "From idea / to live product", "Behind / the screens",
    // "Building / products end to end" (the previous one).
    script: "Meet",
    heading: "Poshitha",
    // Third person. A lead paragraph, then smaller supporting ones (after romancaseres.cloud).
    // In the supporting paragraphs plain strings are text; { text, href } is a highlighted link.
    // *Starred* phrases get an ink marker that sweeps in as About arrives (owner, 2026-12-11), so
    // a skimming reader takes in only those.
    lead: "Poshitha is a *senior full stack engineer* in Sri Lanka, building software *since 2018* and owning products *end to end*: from the first requirements call and the data model to the interface and the pipeline that puts it *live on AWS*.",
    paragraphs: [
      [
        "Eight years across taxi booking apps, warehouse scanners and a London edtech platform. Today, at Zerobeta, it means fintech and blockchain: asset tokenization, a Canton Network wallet and Innovo Markets, a carbon certificate marketplace on Ethereum.",
      ],
      [
        "Away from the day job, Poshitha built ",
        { text: "Panchikawaththa", href: "https://pnchikawatta.com" },
        ", a Sri Lankan social platform that is *live today*, the ",
        { text: "Saranga Nanayakkara Photography", href: "https://www.sarangananayakkara.com" },
        " website and a point of sale system for up to fifty stores. Happiest when *trying something new*, Poshitha is glad to take on any kind of business.",
      ],
    ],
    // DRAFT, from the owner's career history (2026-11-25) and, since 2026-12-11, every tool in the
    // stacks of their projects (data/projects.ts). Logos in lib/tech.ts. Laid out like the system
    // they build: client side (Frontend, Mobile) left, server side (Backend, Data) right, then
    // Web3 and the tools across the bottom. Each tool links to the projects that used it.
    skills: [
      { group: "Frontend", items: ["TypeScript", "React", "Next.js", "Redux", "MUI", "Tailwind CSS", "Bootstrap", "Three.js"] },
      { group: "Backend", items: ["Node.js", "NestJS", "Express", "Java", "Spring Boot", "Kafka", "PHP", "Laravel"] },
      { group: "Mobile", items: ["Android", "React Native", "Firebase", "Huawei HMS"] },
      { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma", "Drizzle"] },
      { group: "Web3", items: ["Ethereum", "Solidity", "Hardhat", "OpenZeppelin", "Ethers", "wagmi"] },
      { group: "Cloud and tools", items: ["AWS", "Docker", "Vercel", "Heroku", "Turborepo", "Git", "Jest", "Datadog"] },
    ],
  },

  // Page sections, in order. Drives the top navigation and the section anchors.
  sections: [
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "beyond", label: "Beyond the code" },
    { id: "contact", label: "Contact" },
  ],

  meta: {
    title: "Poshitha Adhikari · Senior full stack engineer",
    description:
      "Portfolio of Poshitha Adhikari, a senior full stack engineer shipping web products end to end, from the data model to the last pixel.",
  },
} as const;

export const contactHref = site.email ? `mailto:${site.email}` : null;
