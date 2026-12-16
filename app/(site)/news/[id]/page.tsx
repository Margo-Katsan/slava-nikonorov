import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { formatNewsDate, getPublishedNewsById } from "@/lib/news/posts";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await getPublishedNewsById(id);
  if (!post) return { title: "Новину не знайдено" };
  return {
    title: `${post.title} — Слава Ніконоров`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      ...(post.coverUrl ? { images: [{ url: post.coverUrl }] } : {}),
    },
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { id } = await params;
  const post = await getPublishedNewsById(id);
  if (!post) notFound();

  return (
    <main className="min-h-[72dvh] bg-site-bg px-5 py-12 text-site-cream sm:px-8 sm:py-20">
      <article className="mx-auto w-full max-w-[930px]">
        <Link
          href="/news"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-[#60c9b0] hover:underline focus-visible:outline-2 focus-visible:outline-[#60c9b0]"
        >
          <ArrowLeft size={17} aria-hidden="true" /> Усі новини
        </Link>
        <header className="mt-9 border-b border-[#7d5848]/45 pb-9">
          <p className="text-[11px] font-semibold tracking-[.2em] text-[#5ac1a9] uppercase">
            Слава Ніконоров / Новини
          </p>
          <h1 className="mt-5 font-serif text-[clamp(2.45rem,5.5vw,4.7rem)] leading-[1.1] tracking-[-.035em] text-[#f3e5d4]">
            {post.title}
          </h1>
          <time
            dateTime={post.publishedAt?.toISOString()}
            className="mt-6 block text-xs tracking-[.08em] text-[#b8a08e]"
          >
            {formatNewsDate(post.publishedAt)}
          </time>
        </header>
        {post.coverUrl && (
          <figure className="mx-auto mt-10 w-full max-w-[620px]">
            {/* Портретные фото и афиши без кропа, даже при необычных пропорциях. */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[14px] border border-[#80634c]/60 bg-[radial-gradient(ellipse_at_50%_35%,#43332b_0%,#261b17_68%,#191310_100%)] p-3 shadow-[0_22px_55px_rgba(0,0,0,.35)] sm:p-5">
              <div className="relative size-full overflow-hidden rounded-md border border-[#90765b]/20">
                <Image
                  src={post.coverUrl}
                  alt={post.coverAlt || post.title}
                  fill
                  unoptimized
                  priority
                  sizes="(max-width: 639px) 90vw, 620px"
                  className="object-contain"
                />
              </div>
            </div>
          </figure>
        )}
        <p className="mt-9 font-serif text-[clamp(1.25rem,2.4vw,1.6rem)] leading-[1.7] text-[#e2cbbb]">
          {post.excerpt}
        </p>
        <div className="mt-9 border-l-2 border-[#4cc1a7]/65 pl-5 text-[15px] leading-[2] break-words whitespace-pre-line text-[#d6c2b1] sm:pl-8 sm:text-[17px]">
          {post.body}
        </div>
        <div className="mt-14 border-t border-[#745a48]/45 pt-7">
          <Link
            href="/news"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-[#5dcbb1] hover:underline"
          >
            <ArrowLeft size={17} /> Повернутися до архіву
          </Link>
        </div>
      </article>
    </main>
  );
}
