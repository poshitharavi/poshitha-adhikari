// All portfolio content lives here so copy edits never touch layout code.
// Values marked TODO still need confirmation from the owner.

export const site = {
  name: "Poshitha Adhikari",
  shortName: "Poshitha",
  role: "Senior full stack engineer",

  // From the owner's CV. Confirm this is the address to publish.
  email: "raviposhitha@gmail.com",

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
    script: "Building",
    heading: "products end to end",
    // Third person. A lead paragraph, then smaller supporting ones (after romancaseres.cloud).
    // In the supporting paragraphs plain strings are text; { text, href } is a highlighted link.
    lead: "Poshitha is a senior full stack engineer based in Sri Lanka, building software since 2018 with a knack for owning a product end to end: from the first requirements call and the data model to the interface and the pipeline that puts it live on AWS.",
    paragraphs: [
      [
        "That path runs through taxi booking apps, warehouse scanners and an edtech platform built with a team in London. Today, at Zerobeta, it means fintech and blockchain: trading platforms, digital wallets and Innovo Markets, where renewable energy certificates are minted as NFTs and sold by bidding.",
      ],
      [
        "Away from the day job, Poshitha built ",
        { text: "Panchikawaththa", href: "https://pnchikawatta.com" },
        ", a Sri Lankan social platform that is live today.",
      ],
    ],
    // DRAFT, from the owner's career history (2026-11-25): owner to confirm. Logos in lib/tech.ts.
    skills: [
      { group: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Three.js"] },
      { group: "Mobile", items: ["Android", "React Native"] },
      { group: "Backend", items: ["Node.js", "NestJS", "Java", "Spring Boot", "Laravel"] },
      { group: "Data", items: ["PostgreSQL", "MySQL", "Redis", "Prisma"] },
      { group: "Cloud", items: ["AWS", "Docker", "Vercel", "Git"] },
    ],
  },

  // Page sections, in order. Drives the top navigation and the section anchors.
  sections: [
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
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
