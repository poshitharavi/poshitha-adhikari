import {
  type SimpleIcon,
  siAndroid,
  siApachekafka,
  siBootstrap,
  siCodeigniter,
  siJest,
  siJquery,
  siEthereum,
  siEthers,
  siDatadog,
  siExpo,
  siExpress,
  siRedux,
  siSolidity,
  siSonarqubeserver,
  siStoryblok,
  siFastify,
  siFirebase,
  siGooglemaps,
  siHuawei,
  siKeycloak,
  siMui,
  siNx,
  siOpenzeppelin,
  siPhp,
  siTurborepo,
  siZod,
  siDocker,
  siDrizzle,
  siGit,
  siGsap,
  siLaravel,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siPwa,
  siReact,
  siRedis,
  siSpringboot,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siWagmi,
} from "simple-icons";

/**
 * Every technology the site names, with its logo from Simple Icons (CC0). Brands Simple Icons
 * may not carry (Amazon, Java, JSP, Heroku) get a lettered tile instead (`mark`). Add a name here before
 * using it in `data/`; the type keeps the two in step.
 */
const marks = {
  TypeScript: siTypescript,
  React: siReact,
  "React Native": siReact,
  Expo: siExpo,
  Redux: siRedux,
  Storyblok: siStoryblok,
  Datadog: siDatadog,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  "Three.js": siThreedotjs,
  "React Three Fiber": siThreedotjs,
  GSAP: siGsap,
  PWA: siPwa,
  Android: siAndroid,
  "Node.js": siNodedotjs,
  Express: siExpress,
  NestJS: siNestjs,
  Java: "Java",
  "Spring Boot": siSpringboot,
  JSP: "JSP",
  Laravel: siLaravel,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  MongoDB: siMongodb,
  Redis: siRedis,
  Prisma: siPrisma,
  Drizzle: siDrizzle,
  AWS: "aws",
  "AWS S3": "S3",
  Docker: siDocker,
  Vercel: siVercel,
  Heroku: "HK",
  Git: siGit,
  PHP: siPhp,
  CodeIgniter: siCodeigniter,
  Bootstrap: siBootstrap,
  jQuery: siJquery,
  "Eloquent ORM": "ORM",
  MUI: siMui,
  "Google Maps": siGooglemaps,
  "Huawei HMS": siHuawei,
  Kafka: siApachekafka,
  SonarQube: siSonarqubeserver,
  Keycloak: siKeycloak,
  Ethereum: siEthereum,
  Ethers: siEthers,
  Solidity: siSolidity,
  Hardhat: "HH",
  OpenZeppelin: siOpenzeppelin,
  wagmi: siWagmi,
  Jest: siJest,
  Fastify: siFastify,
  Firebase: siFirebase,
  Turborepo: siTurborepo,
  Zod: siZod,
  Nx: siNx,
} satisfies Record<string, SimpleIcon | string>;

export type Tech = keyof typeof marks;

/** The logo, or the letters for a tile when there is no logo. */
export function techMark(name: Tech): { icon: SimpleIcon } | { letters: string } {
  const mark = marks[name];
  return typeof mark === "string" ? { letters: mark } : { icon: mark };
}

const luminance = (hex: string) => {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

/** Reference surfaces: the Work cards (`ink-raised`) and the cream sheet. */
const SURFACES = { dark: luminance("1F1F1F"), light: luminance("F1CFA1") };

/** Least contrast a brand colour needs to stay: logos are small, and dark ones sink into ink. */
const MIN_CONTRAST = { dark: 2.2, light: 1.6 };

/**
 * The brand colour, unless it would vanish on the surface (Next.js black or the PWA purple on
 * dark, the JS yellow on cream): then cream on dark surfaces, ink on light ones.
 */
export function logoColor(hex: string, surface: "dark" | "light") {
  if (contrast(luminance(hex), SURFACES[surface]) >= MIN_CONTRAST[surface]) return `#${hex}`;
  return surface === "dark" ? "var(--color-paper)" : "var(--color-ink)";
}
