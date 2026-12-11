import type { ProjectEntry } from "./projects";

/**
 * Experience: the record of workplaces, newest first, after the results table on landonorris.com
 * (owner's screen recording, 2026-12-11). DRAFT from the owner's career story (2026-11-25):
 * owner to confirm the titles (ZeroBeta's above all) and the years.
 *
 * `image` is a PLACEHOLDER (picsum, a fixed random photo per row) until the owner sends a photo
 * for every workplace. `projects` picks this row's projects on the Projects page, and its link.
 */
export type Workplace = {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly field: string;
  readonly place: string;
  readonly from: number;
  readonly to: number | null;
  readonly image: { readonly src: string; readonly alt: string };
  /** The Projects page, opened on this row's projects: a search, or company work or side projects. */
  readonly projects: { readonly q: string } | { readonly kind: ProjectEntry["kind"] };
};

const photo = (seed: string) => ({ src: `https://picsum.photos/seed/xp-${seed}/640/800`, alt: "" });

export const experience = {
  script: "Career",
  heading: "Record",
  intro: "Every workplace since 2018, newest first. Open one to see the projects built there.",
  workplaces: [
    {
      id: "zerobeta",
      company: "ZeroBeta",
      role: "Senior full stack engineer", // TODO: owner to confirm the title
      field: "Fintech and blockchain",
      place: "Sri Lanka",
      from: 2024,
      to: null,
      image: photo("zerobeta"),
      projects: { q: "ZeroBeta" },
    },
    {
      id: "third-space-global",
      company: "Third Space Global",
      role: "Senior software engineer",
      field: "Edtech",
      place: "Remote, London team",
      from: 2021,
      to: 2024,
      image: photo("tsg"),
      projects: { q: "Third Space Global" },
    },
    {
      id: "link-lanka",
      company: "Link Lanka",
      role: "Software engineer",
      field: "Taxi and mobility",
      place: "Sri Lanka",
      from: 2019,
      to: 2021,
      image: photo("linklanka"),
      projects: { q: "Link Lanka" },
    },
    {
      id: "zeropoint",
      company: "Zeropoint",
      role: "Intern",
      field: "Warehouse and manufacturing",
      place: "Sri Lanka",
      from: 2018,
      to: 2018,
      image: photo("zeropoint"),
      projects: { q: "Zeropoint" },
    },
    {
      id: "apps-technologies",
      company: "Apps Technologies",
      role: "Intern",
      field: "Government and banking",
      place: "Sri Lanka",
      from: 2018,
      to: 2018,
      image: photo("apps"),
      projects: { q: "Apps Technologies" },
    },
    {
      id: "freelance",
      company: "Freelance",
      role: "Freelance and own products",
      field: "Retail, social and marketplaces",
      place: "Remote",
      from: 2022,
      to: null,
      image: photo("freelance"),
      projects: { kind: "Side project" },
    },
  ],
} as const satisfies { workplaces: readonly Workplace[] } & Record<string, unknown>;

export const years = (w: Pick<Workplace, "from" | "to">) =>
  w.to === w.from ? `${w.from}` : `${w.from} – ${w.to ?? "Now"}`;
