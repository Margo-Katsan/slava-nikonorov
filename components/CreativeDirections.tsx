import { CreativeDirectionLink } from "@/components/CreativeDirectionLink";

import { sections } from "@/lib/content";

// Keep these in the same order as `sections` in lib/content.ts.
// This uses only the six icons already present in the project.
const sectionImages = [
  "/icons/cinema.png",
  "/icons/theatre.png",
  "/icons/my-cinema.png",
  "/icons/painting.png",
  "/icons/writing.png",
  "/icons/gallery.png",
] as const;

/** A compact, editorial directory rather than six oversized UI cards. */
export function CreativeDirections() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto w-full max-w-[1360px] scroll-mt-28 px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
    >
      <div className="grid items-start gap-9 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.55fr)] lg:gap-16 xl:gap-24">
        <header className="lg:pt-5">
          <p className="mb-5 text-[11px] font-medium tracking-[0.17em] text-site-accent uppercase">
            Мій творчий світ
          </p>

          <h2
            id="work-title"
            className="max-w-[520px] font-serif text-[clamp(3rem,4.4vw,4.8rem)] leading-[1.02] font-normal tracking-[-0.04em] text-site-cream"
          >
            Те, що я <span className="block text-site-accent italic">наробив.</span>
          </h2>

          <p className="mt-6 max-w-[370px] text-[15px] leading-[1.8] text-site-muted">
            Кіно, театр, власні відео, малюнки й тексти. Дивитися можна в будь-якому порядку.
          </p>
        </header>

        <nav aria-label="Розділи творчості">
          <div className="grid grid-cols-1 border-t border-site-border/45 sm:grid-cols-2">
            {sections.map((section, index) => (
              <CreativeDirectionLink
                key={section.slug}
                section={section}
                iconSrc={sectionImages[index] ?? "/icons/star.png"}
                index={index}
              />
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}
