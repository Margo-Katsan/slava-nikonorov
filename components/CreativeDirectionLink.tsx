import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "@/components/Icons";

import type { Section } from "@/lib/content";

type CreativeDirectionLinkProps = {
  section: Pick<Section, "slug" | "title" | "subtitle">;
  iconSrc: string;
  index: number;
};

/**
 * A single entry in the creative index. No fake buttons or decorative cards:
 * the entire row is a link, with the original section routes preserved.
 */
export function CreativeDirectionLink({ section, iconSrc, index }: CreativeDirectionLinkProps) {
  return (
    <Link
      href={`/${section.slug}`}
      aria-label={`Перейти до розділу «${section.title}»`}
      className={`group relative flex min-h-[116px] min-w-0 items-center gap-3 border-b border-site-border/45 py-5 transition-colors duration-200 hover:bg-site-surface/30 focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-accent sm:min-h-[132px] sm:gap-4 ${
        index % 2 === 0 ? "sm:pr-5" : "sm:border-l sm:border-l-site-border/25 sm:pl-5"
      }`}
    >
      <Image
        src={iconSrc}
        alt=""
        width={80}
        height={80}
        sizes="(max-width: 640px) 64px, 72px"
        className="h-[62px] w-[62px] shrink-0 object-contain sm:h-[72px] sm:w-[72px]"
      />

      <span className="min-w-0 flex-1">
        <span className="block font-serif text-[22px] leading-tight text-site-cream transition-colors duration-200 group-hover:text-site-accent sm:text-[24px]">
          {section.title}
        </span>
        <span className="mt-1.5 block text-[12px] leading-[1.55] text-site-muted">
          {section.subtitle}
        </span>
      </span>

      <ArrowUpRight
        size={19}
        aria-hidden="true"
        className="mt-1 shrink-0 self-center text-site-accent/65 transition-colors duration-200 group-hover:text-site-accent"
      />
    </Link>
  );
}
