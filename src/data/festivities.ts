/** Pré-visualizações A4 geradas a 1200px de largura. */
export const festiveMenuImageSize = {
  width: 1200,
  height: 1697
} as const;

export const festiveHero = {
  natal: {
    anchor: "menus",
    photo: "/festividades/natal_capa.jpg",
    lightsDesktop: "/festividades/natal_luzes_desktop.png",
    lightsMobile: "/festividades/natal_luzes_mobile.png",
    width: 1536,
    height: 2048
  },
  reveillon: {
    anchor: "menu",
    desktop: "/festividades/reveillon-hero-desktop.webp",
    mobile: "/festividades/reveillon-hero-mobile.webp",
    width: 2400,
    height: 1200
  }
} as const;

export const festivityAssets = {
  natal: {
    pt: {
      image: "/festividades/natal-2026-pt.webp",
      pdf: "/festividades/natal-2026-pt.pdf"
    },
    en: {
      image: "/festividades/christmas-2026-en.webp",
      pdf: "/festividades/christmas-2026-en.pdf"
    }
  },
  reveillon: {
    pt: {
      image: "/festividades/reveillon-2026.webp",
      pdf: "/festividades/reveillon-2026.pdf"
    },
    en: {
      image: "/festividades/reveillon-2026.webp",
      pdf: "/festividades/reveillon-2026.pdf"
    }
  }
} as const;

/**
 * Hero sazonal da homepage (Réveillon 2026).
 * Ativo enquanto `enabled` for true e a data atual for anterior a `until`.
 * Depois de `until`, a homepage volta sozinha ao slideshow normal (revalidação horária em page.tsx).
 */
export const homeSeasonalHero = {
  enabled: true,
  until: "2027-01-01T00:00:00Z",
  primaryHref: "/reservations",
  menuHref: "/festividades/reveillon",
  desktop: { src: "/images/hero/reveillon-2026-home-desktop.webp", width: 2400, height: 1200 },
  mobile: { src: "/images/hero/reveillon-2026-home-mobile.webp", width: 1200, height: 2200 },
  invitation: { src: "/images/hero/reveillon-2026-invitation.webp", width: 1200, height: 1500 }
} as const;

export function isHomeSeasonalHeroActive(now: Date = new Date()): boolean {
  return homeSeasonalHero.enabled && now.getTime() < Date.parse(homeSeasonalHero.until);
}
