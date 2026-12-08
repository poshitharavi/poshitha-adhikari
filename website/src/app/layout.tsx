import type { Metadata } from "next";
import { Anton, Geist_Mono, Montserrat, Mrs_Saint_Delafield, Noto_Sans_Sinhala, Noto_Sans_Tamil } from "next/font/google";
import { Cursor } from "@/components/cursor";
import { PageTransition } from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/data/site";
import "./globals.css";

/* Brand fonts, matched to the "Building My Own Legacy" posters. */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const script = Mrs_Saint_Delafield({
  variable: "--font-mrs-saint-delafield",
  weight: "400",
  subsets: ["latin"],
});

/* Mono for technology labels only (`tech-label`), after the skills list on romancaseres.cloud. */
const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* Sinhala and Tamil letters for the hero greeter (Anton has none); used as fallbacks in --font-display. */
const sinhala = Noto_Sans_Sinhala({
  variable: "--font-noto-sinhala",
  weight: "700",
  subsets: ["sinhala"],
});

const tamil = Noto_Sans_Tamil({
  variable: "--font-noto-tamil",
  weight: "700",
  subsets: ["tamil"],
});

export const metadata: Metadata = {
  title: site.meta.title,
  description: site.meta.description,
  openGraph: {
    title: site.meta.title,
    description: site.meta.description,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${anton.variable} ${script.variable} ${mono.variable} ${sinhala.variable} ${tamil.variable} antialiased`}
    >
      <body>
        <a
          href="#main"
          className="button-sm fixed top-4 left-4 z-100 -translate-y-24 rounded-full bg-ink px-3 py-2 text-cream transition duration-300 ease-out-expo focus:translate-y-0"
        >
          Skip to content
        </a>
        {children}
        <SiteFooter />
        <PageTransition />
        <Cursor />
      </body>
    </html>
  );
}
