import Image from "next/image";
import Link from "next/link";

import { HeroFaces } from "@/components/HeroFaces";
import { ArrowUpRight } from "@/components/Icons";
import { TodayThought } from "@/components/TodayThought";

/**
 * The opening scene of the site. The photo background belongs only to Hero.
 * Desktop: editorial text at left, the existing portrait collage at right.
 * Mobile: title, collage, introduction, links and today's thought in that order.
 */
export function HomeHero() {
  return (
    <section
      aria-labelledby="home-title"
      className="relative isolate overflow-hidden bg-site-bg text-site-cream"
    >
      {/* The background never extends into the following sections. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[url('/images/bg-hero.png')] bg-cover bg-center opacity-60 lg:bg-top lg:opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-site-bg/65 via-site-bg/35 to-site-bg lg:bg-gradient-to-r lg:from-site-bg/90 lg:via-site-bg/50 lg:to-site-bg/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-site-bg to-transparent"
      />

      <div className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="relative lg:min-h-[780px]">
          {/* Title is the first thing a visitor reads on a phone. */}
          <header className="relative z-20 max-w-[610px] pt-14 sm:pt-20 lg:pt-[112px]">
            <p className="mb-7 text-[11px] leading-5 tracking-[0.13em] text-site-cream/70 sm:text-[12px]">
              Актор · Режисер · Художник · Автор
            </p>

            <h1 id="home-title" className="m-0 font-serif font-normal tracking-[-0.055em]">
              <span className="block text-[clamp(4rem,12vw,6.15rem)] leading-[0.94] text-site-cream lg:text-[clamp(5.5rem,7.4vw,7.25rem)]">
                Слава
              </span>
              <span className="mt-1 block text-[clamp(2.85rem,9.5vw,5rem)] leading-[1.06] text-site-accent italic lg:text-[clamp(4.5rem,6.25vw,6.4rem)]">
                Ніконоров
              </span>
            </h1>
          </header>

          {/* On desktop the collage covers the entire Hero, not a grid row. */}
          <div className="relative z-0 mt-3 h-[clamp(350px,110vw,500px)] w-full sm:h-[510px] lg:absolute lg:inset-0 lg:mt-0 lg:h-full">
            <HeroFaces />
          </div>

          <div className="relative z-20 w-full max-w-[445px] pt-3 pb-16 sm:pb-20 lg:pt-12">
            <p className="font-serif text-[21px] leading-[1.45] text-site-cream sm:text-[24px]">
              Граю, знімаю, малюю, пишу.
            </p>
            <p className="mt-3 max-w-[410px] text-[14px] leading-[1.85] text-site-cream/75 sm:text-[15px]">
              Приміряю різні образи, вигадую історії та знаходжу незвичайне у звичайному.
            </p>

            <nav
              aria-label="Швидкі посилання"
              className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4"
            >
              <Link
                href="#work"
                className="group inline-flex min-h-[50px] items-center gap-4 rounded-[4px] bg-site-accent px-6 text-[13px] font-semibold text-site-bg transition-colors hover:bg-site-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-site-accent"
              >
                Дивитися роботи
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                />
              </Link>

              <Link
                href="#bio"
                className="group inline-flex min-h-[48px] items-center gap-2.5 font-serif text-[18px] text-site-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-site-accent"
              >
                <Image
                  src="/icons/star.png"
                  alt=""
                  width={24}
                  height={24}
                  className="size-6 object-contain transition-transform duration-200 group-hover:rotate-12 motion-reduce:transition-none"
                />
                <span className="border-b border-site-cream/35 pb-0.5 transition-colors group-hover:border-site-accent group-hover:text-site-accent">
                  Біографія
                </span>
              </Link>
            </nav>

            {/* Existing editable quote, without a second decorative heading. */}
            <aside
              aria-label="Думка на сьогодні"
              className="mt-11 border-t border-site-cream/20 pt-6 sm:mt-12"
            >
              <div className="[&_.quote-frame-lines]:!hidden [&_.quote-sketch]:!m-0 [&_.quote-sketch]:!max-w-none [&_.quote-sketch]:!border-0 [&_.quote-sketch]:!bg-transparent [&_.quote-sketch]:!p-0 [&_.quote-sketch]:!shadow-none [&_.quote-sketch_p]:!font-serif [&_.quote-sketch_p]:!text-[17px] [&_.quote-sketch_p]:!leading-[1.65] [&_.quote-sketch_p]:!text-site-cream/90 [&_.quote-sketch_p]:!italic [&_.quote-top]:!mb-3 [&_.quote-top]:!text-site-muted [&_.quote-top_button]:!text-site-muted">
                <TodayThought />
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
