import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { NewsCard } from "@/components/NewsSection";

import { getPublishedNews } from "@/lib/news/posts";

export const metadata: Metadata = {
  title: "Новини — Слава Ніконоров",
  description: "Нові ролі, прем’єри, події та творчі історії Слави Ніконорова.",
};

export default async function NewsArchivePage() {
  const posts = await getPublishedNews(48);
  return (
    <main className="min-h-[70dvh] bg-site-bg px-5 py-12 text-site-cream sm:px-8 sm:py-20">
      <div className="mx-auto max-w-[1280px]">
        <Link
          href="/home#news"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-[#60c9b0] hover:underline focus-visible:outline-2 focus-visible:outline-[#60c9b0]"
        >
          <ArrowLeft size={17} aria-hidden="true" /> На головну
        </Link>
        <p className="mt-10 text-[11px] tracking-[.2em] text-[#59bda6] uppercase">
          Творчий щоденник / Архів подій
        </p>
        <h1 className="mt-3 font-serif text-[clamp(2.8rem,6vw,5.1rem)] leading-none text-[#f1e1d2]">
          Усі <span className="text-[#54c0a6] italic">новини</span>
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-7 text-[#c1a99b]">
          Вистави, знімальні майданчики, прем’єри, подорожі та інші історії.
        </p>

        {posts.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#785441]/50 bg-[#2c211c] p-8 text-center font-serif text-xl text-[#c8b19e]">
            Новин поки немає. Але нові історії вже на підході.
          </div>
        ) : (
          <div className="mx-auto mt-12 grid max-w-[520px] grid-cols-1 items-stretch gap-6 md:max-w-none md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {posts.map((post) => (
              <NewsCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
