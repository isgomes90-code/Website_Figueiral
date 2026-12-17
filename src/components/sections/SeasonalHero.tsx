import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { LuxuryButton } from "@/components/ui/LuxuryButton";
import { homeSeasonalHero } from "@/data/festivities";
import { editorialEyebrowClasses, heroDisplayTitleClasses, heroLeadClasses } from "@/lib/sectionTitle";

/** Escurece o texto à esquerda e baixa as serpentinas, sem apagar a luz da sala. */
const readingOverlayStyle: CSSProperties = {
  background: `linear-gradient(
    96deg,
    rgba(14, 18, 16, 0.62) 0%,
    rgba(14, 18, 16, 0.4) 32%,
    rgba(14, 18, 16, 0.22) 62%,
    rgba(14, 18, 16, 0.3) 100%
  )`
};

/**
 * Duas serpentinas numa camada própria, à frente da moldura e fora do conteúdo.
 * Em mobile ficam ocultas: o cartão ocupa a largura e não há espaço negativo.
 */
function Ribbon({
  d,
  id,
  className,
  viewBox
}: {
  d: string;
  id: string;
  className: string;
  viewBox: string;
}) {
  return (
    <svg className={className} viewBox={viewBox} fill="none" aria-hidden>
      <path d={d} stroke="#3F2E22" strokeWidth="6.2" strokeLinecap="round" opacity="0.38" />
      <path d={d} stroke={`url(#${id})`} strokeWidth="3.7" strokeLinecap="round" />
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#E7D4B2" stopOpacity="0.72" />
          <stop offset="0.46" stopColor="#C4A36A" />
          <stop offset="1" stopColor="#8C6844" stopOpacity="0.9" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function CardStreamers() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block" aria-hidden>
      <Ribbon
        id="seasonal-ribbon-tl"
        viewBox="0 0 78 168"
        className="absolute -left-[3.5rem] -top-1 h-[8.2rem] w-[5.15rem]"
        d="M22 30C40 18 52 20 64 12C74 6 77 16 70 26C46 38 16 42 14 58C12 74 38 80 34 96C30 112 12 118 18 134C24 150 38 158 32 166"
      />
      <Ribbon
        id="seasonal-ribbon-br"
        viewBox="0 0 76 150"
        className="absolute -bottom-[1.7rem] -right-[2.35rem] h-[6.6rem] w-[4.55rem]"
        d="M46 4C62 14 64 26 50 36C36 46 56 54 60 68C64 80 34 84 10 92C1 98 20 108 40 118C54 128 66 138 56 148"
      />
    </div>
  );
}

/**
 * Hero sazonal (Réveillon): texto à esquerda e convite editorial à direita.
 * A fotografia de fundo continua a ser servida tal como está, sem o otimizador do Next.
 * Server component: sem JavaScript no cliente.
 */
export function SeasonalHero({ copy, lang }: { copy: Dictionary["seasonalHero"]; lang: Locale }) {
  const { desktop, mobile, invitation } = homeSeasonalHero;
  const reserveHref = localizedPath(lang, homeSeasonalHero.primaryHref);

  return (
    <section className="grain hero-grain relative min-h-[88vh] overflow-hidden bg-[#1b211d] lg:max-h-[980px] lg:min-h-[86vh]">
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
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_42%] brightness-[0.86] saturate-[0.9] md:object-[50%_18%] lg:object-[58%_50%]"
          />
        </picture>
      </div>

      <div className="pointer-events-none absolute inset-0 z-[2]" style={readingOverlayStyle} aria-hidden />

      <div className="section-shell relative z-10 flex min-h-[88vh] items-center pt-[8.25rem] pb-16 sm:pt-32 sm:pb-20 lg:min-h-[86vh] lg:pb-16 xl:pt-28">
        <div className="flex w-full flex-col items-start gap-11 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
          <div className="w-full max-w-[40rem] lg:max-w-[48%]">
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
              className={`mt-8 max-w-[32rem] text-cream/[0.88] sm:mt-9 lg:mt-10 ${heroLeadClasses}`}
              style={{ textShadow: "0 1px 12px rgba(10, 7, 5, 0.38)" }}
            >
              {copy.subtitle}
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:mt-10 xl:flex-row">
              <LuxuryButton
                href={reserveHref}
                className="border-[1.5px] border-cream/80 bg-[rgba(156,121,87,1)] shadow-[0_16px_38px_rgba(10,7,5,0.55)] hover:border-cream"
              >
                {copy.primaryCta}
              </LuxuryButton>
              <LuxuryButton
                href={localizedPath(lang, homeSeasonalHero.menuHref)}
                variant="secondary"
                className="border-cream/50 bg-cream/15 text-cream hover:bg-cream hover:text-charcoal"
              >
                {copy.secondaryCta}
              </LuxuryButton>
            </div>
          </div>

          <div className="relative w-full lg:w-[38%]">
            <Link
              href={reserveHref}
              className="group relative z-[1] block w-full border border-cream/80 bg-cream text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
            >
            <div className="p-[0.4rem] sm:p-[0.45rem]">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={invitation.src}
                  alt={copy.invitation.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 38vw, (min-width: 1024px) 36vw, 100vw"
                  quality={82}
                  className="object-cover object-[50%_50%]"
                />
              </div>
            </div>
            <div className="px-5 pb-5 pt-3 sm:px-6 sm:pb-6 sm:pt-3.5">
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-walnut">{copy.invitation.when}</p>
              <p className="mt-2.5 font-display text-[1.7rem] font-medium leading-none tracking-[-0.03em] text-charcoal sm:text-[1.85rem]">
                {copy.invitation.price}
              </p>
              <p className="mt-4 border-t border-charcoal/10 pt-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-gold">
                {copy.invitation.reserve}
              </p>
            </div>
            </Link>
            <CardStreamers />
          </div>
        </div>
      </div>
    </section>
  );
}
