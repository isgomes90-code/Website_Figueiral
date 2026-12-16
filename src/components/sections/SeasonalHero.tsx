import type { CSSProperties } from "react";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { LuxuryButton } from "@/components/ui/LuxuryButton";
import { homeSeasonalHero } from "@/data/festivities";
import { editorialEyebrowClasses, heroDisplayTitleClasses, heroLeadClasses } from "@/lib/sectionTitle";

/** Mesmo overlay do Hero normal: escurece o lado do texto, deixa a luz à direita. */
const readingOverlayStyle: CSSProperties = {
  background: `linear-gradient(
    92deg,
    rgba(14, 18, 16, 0.55) 0%,
    rgba(14, 18, 16, 0.38) 38%,
    rgba(14, 18, 16, 0.12) 66%,
    rgba(14, 18, 16, 0) 100%
  )`
};

/**
 * Hero sazonal (Réveillon) — imagem única, sem slideshow, com art direction:
 * desktop (≥1024px) 2400×1200 e mobile/tablet 1200×2200.
 * As imagens são servidas tal como estão (WebP q92, ~110 KB): o otimizador do Next
 * recomprime gradientes escuros e cria faixas/blocos visíveis.
 * Server component: sem JavaScript no cliente.
 */
export function SeasonalHero({ copy, lang }: { copy: Dictionary["seasonalHero"]; lang: Locale }) {
  const { desktop, mobile } = homeSeasonalHero;

  return (
    <section className="grain hero-grain relative min-h-[88vh] max-h-[980px] overflow-hidden bg-[#1b211d] lg:min-h-[86vh]">
      <div className="absolute inset-0 z-0" aria-hidden>
        <picture>
          <source media="(min-width: 1024px)" srcSet={desktop.src} width={desktop.width} height={desktop.height} />
          <img
            src={mobile.src}
            width={mobile.width}
            height={mobile.height}
            alt={copy.imageAlt}
            fetchPriority="high"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_50%] md:object-[50%_0%] lg:object-[100%_50%]"
          />
        </picture>
      </div>

      <div className="pointer-events-none absolute inset-0 z-[2]" style={readingOverlayStyle} aria-hidden />

      <div className="section-shell relative z-10 flex min-h-[88vh] max-h-[980px] items-center pt-[8.25rem] pb-24 sm:pt-32 sm:pb-28 lg:min-h-[86vh] xl:pt-28 xl:pb-32">
        <div className="w-full max-w-[50rem]">
          <p
            className={`mb-5 text-gold sm:mb-6 ${editorialEyebrowClasses} tracking-[0.38em] sm:tracking-[0.4em]`}
            style={{ textShadow: "0 1px 8px rgba(10, 7, 5, 0.35)" }}
          >
            {copy.eyebrow}
          </p>
          <h1
            className={`${heroDisplayTitleClasses} text-cream`}
            style={{ textShadow: "0 1px 22px rgba(10, 7, 5, 0.42)" }}
          >
            {copy.title}
          </h1>
          <p
            className={`mt-8 max-w-[34rem] text-cream/[0.88] sm:mt-9 lg:mt-10 ${heroLeadClasses}`}
            style={{ textShadow: "0 1px 12px rgba(10, 7, 5, 0.38)" }}
          >
            {copy.subtitle}
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:mt-10 sm:flex-row">
            <LuxuryButton
              href={localizedPath(lang, homeSeasonalHero.primaryHref)}
              className="border-[1.5px] border-cream/80 bg-[rgba(156,121,87,1)] shadow-[0_16px_38px_rgba(10,7,5,0.55)] hover:border-cream"
            >
              {copy.primaryCta}
            </LuxuryButton>
            <LuxuryButton
              href={localizedPath(lang, "/reservations")}
              variant="secondary"
              className="border-cream/50 bg-cream/15 text-cream hover:bg-cream hover:text-charcoal"
            >
              {copy.secondaryCta}
            </LuxuryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
