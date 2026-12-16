import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { type PublicNewsPost, formatNewsDate, getPublishedNews } from "@/lib/news/posts";

// Вертикальные афиши и портреты отображаются ПОЛНОСТЬЮ.
// Даже если пользователь выберет горизонтальное фото, оно поместится внутри
// тёмного матового паспарту без обрезания по краям.
function NewsCard({ post }: { post: PublicNewsPost; featured?: boolean }) {
  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[18px] border border-[#765843]/50 bg-[#291f1a] shadow-[0_14px_36px_rgba(0,0,0,.19)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#52bda5]/60 hover:shadow-[0_22px_45px_rgba(0,0,0,.30)] motion-reduce:transition-none">
      <div className="relative border-b border-[#81614c]/45 bg-[#1c1614] p-3 sm:p-4">
        {/* 3:4 — вертикальный формат театрального постера.
            Важно: object-contain (НЕ object-cover) — фото без кадрирования. */}
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[8px] border border-[#947257]/25 bg-[radial-gradient(ellipse_at_50%_38%,#42312c_0%,#241a17_63%,#181210_100%)] shadow-[inset_0_0_42px_rgba(0,0,0,.18)]">
          {post.coverUrl ? (
            <Image
              src={post.coverUrl}
              alt={post.coverAlt || post.title}
              fill
              unoptimized
              sizes="(max-width: 639px) 90vw, (max-width: 1023px) 44vw, 30vw"
              className="object-contain p-1.5 select-none sm:p-2"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[radial-gradient(ellipse_at_50%_35%,#624337,transparent_60%)]">
              <span className="font-serif text-[clamp(4rem,8vw,6rem)] text-[#e5cdb0]/35 italic select-none">
                СН.
              </span>
              <span className="text-[10px] tracking-[.28em] text-[#c2a188]/65 uppercase">
                Творчий архів
              </span>
            </div>
          )}
        </div>
        <span
          className="pointer-events-none absolute bottom-6 left-6 size-2 rounded-full border border-[#d8b78e]/80 bg-[#9a694b] shadow-[0_1px_4px_#0009] sm:bottom-7 sm:left-7"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute right-6 bottom-6 size-2 rounded-full border border-[#d8b78e]/80 bg-[#9a694b] shadow-[0_1px_4px_#0009] sm:right-7 sm:bottom-7"
          aria-hidden="true"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-5 pt-5 pb-5 sm:px-6 sm:pb-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[9px] font-semibold tracking-[.20em] text-[#a89481] uppercase">
            Хроніка / Подія
          </span>
          <span className="h-px w-6 bg-[#806348]" aria-hidden="true" />
          <time
            className="text-[11px] font-medium tracking-[.08em] text-[#60c6ac]"
            dateTime={post.publishedAt?.toISOString()}
          >
            {formatNewsDate(post.publishedAt)}
          </time>
        </div>
        <h3 className="mt-3 font-serif text-[clamp(1.5rem,2.4vw,1.95rem)] leading-[1.2] text-[#f2e2cf]">
          <Link
            href={`/news/${post.id}`}
            className="outline-none before:absolute before:inset-0 focus-visible:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#5cd3b6]"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-[13px] leading-[1.75] text-[#c4ad9b] sm:text-[14px]">
          {post.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#80604a]/40 pt-5 text-[11px] font-semibold tracking-[.1em] text-[#e5d0ba] uppercase transition-colors group-hover:text-[#6cd7bd]">
          Читати новину <ArrowUpRight size={17} aria-hidden="true" />
        </div>
      </div>
    </article>
  );
}

export { NewsCard };

export async function NewsSection() {
  const posts = await getPublishedNews(3);
  if (posts.length === 0) return null;

  return (
    <section
      id="news"
      aria-labelledby="home-news-title"
      className="relative mx-auto w-full max-w-[1360px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[.2em] text-[#4fc0a6] uppercase">
            <span className="h-px w-9 bg-[#4fc0a6]" aria-hidden="true" />
            ЗА КАДРОМ / ОСТАННІ ПОДІЇ
          </p>
          <h2
            id="home-news-title"
            className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-none tracking-[-.035em] text-[#f3e5d4]"
          >
            Свіжі <span className="text-[#50bfa6] italic">новини.</span>
          </h2>
          <p className="mt-4 max-w-[540px] text-sm leading-7 text-[#bfa99a]">
            Нові ролі, прем'єри, події та маленькі відкриття творчого життя.
          </p>
        </div>
        <Link
          href="/news"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full border border-[#5dbda7]/50 px-5 text-xs font-semibold text-[#e9ddcf] transition-colors hover:bg-[#235146] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5dbda7] sm:self-auto"
        >
          УСІ НОВИНИ <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>

      {/* У всех новостей единый вертикальный формат: никаких широких featured-карточек. */}
      <div className="mx-auto grid max-w-[520px] grid-cols-1 items-stretch gap-6 md:max-w-none md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {posts.map((post) => (
          <NewsCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
