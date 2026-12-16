import type { Metadata } from "next";

import { BioSection } from "@/components/BioSection";
import { ContactSection } from "@/components/ContactSection";
import { CreativeDirections } from "@/components/CreativeDirections";
import { HomeHero } from "@/components/HomeHero";
import { NewsSection } from "@/components/NewsSection";

export const metadata: Metadata = {
  title: "Слава Ніконоров — актор, режисер, художник, автор",
  description:
    "Особистий творчий простір Слави Ніконорова: кіно, театр, власні фільми, живопис, тексти й фотографії.",
};

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-site-bg text-site-cream">
      <HomeHero />
      <CreativeDirections />
      <div
        aria-hidden="true"
        className="mx-auto h-px w-full max-w-[1280px] bg-gradient-to-r from-transparent via-site-border/55 to-transparent"
      />
      <NewsSection />
      <BioSection />
      <ContactSection />
      <div
        aria-hidden="true"
        className="mx-auto mb-8 h-px w-full max-w-[1280px] bg-gradient-to-r from-transparent via-site-border/45 to-transparent"
      />
    </main>
  );
}
