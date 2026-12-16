import type { Lang } from "@/i18n";

/**
 * Основные данные сайта. Значение null означает «данные ещё не подтверждены»:
 * соответствующая кнопка или блок на сайте не показывается.
 */
export const site: {
  name: string;
  phone: { display: string; href: string };
  whatsapp: string;
  instagramUrl: string | null;
  menuUrl: string | null;
  map: { embedUrl: string | null; routeUrl: string | null };
} = {
  name: "ANTARESS KIDS-2",
  phone: { display: "+7 700 080 85 53", href: "tel:+77000808553" },
  whatsapp: "https://wa.me/77000808553",

  /** Например: "https://www.instagram.com/…" */
  instagramUrl: null,

  /** Меню питания: ссылка или файл из public, например "/documents/menu.pdf" */
  menuUrl: null,

  map: {
    /** Адрес из виджета 2GIS (атрибут src у iframe) */
    embedUrl: null,
    /** Ссылка 2GIS «Построить маршрут» */
    routeUrl: null,
  },
};

const whatsappText: Record<Lang, string> = {
  kk: "Сәлеметсіз бе! ANTARESS KIDS-2 балабақшасы туралы ақпарат алғым келеді",
  ru: "Здравствуйте! Хотелось бы узнать подробнее о детском саде ANTARESS KIDS-2",
};

export function whatsappLink(lang: Lang): string {
  return `${site.whatsapp}?text=${encodeURIComponent(whatsappText[lang])}`;
}

export const sectionIds = [
  "about",
  "groups",
  "clubs",
  "gallery",
  "parents",
  "documents",
  "contacts",
] as const;
export type SectionId = (typeof sectionIds)[number];
