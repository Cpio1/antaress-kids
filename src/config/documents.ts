import type { Lang } from "@/i18n";

export const documentCategories = [
  "charter",
  "registration",
  "programs",
  "plans",
  "assessment",
  "other",
] as const;
export type DocumentCategory = (typeof documentCategories)[number];

export type SiteDocument = {
  category: DocumentCategory;
  title: Record<Lang, string>;
  /**
   * Полная ссылка (https://…), файл из public ("/documents/ustav.pdf")
   * или путь внутри внешнего хранилища ("storage:ustav.pdf").
   */
  url: string;
};

/**
 * Адрес внешнего хранилища, например S3-совместимого хранилища в Казахстане:
 * "https://storage.example.kz/antaress". Нужен только для ссылок вида "storage:…".
 */
export const documentStorageUrl = "";

/**
 * Список документов. Пример записи:
 * {
 *   category: "charter",
 *   title: { kk: "Балабақша жарғысы", ru: "Устав детского сада" },
 *   url: "storage:ustav.pdf",
 * },
 */
export const documents: SiteDocument[] = [];
