import { kk, type Dictionary } from "./kk";
import { ru } from "./ru";

export type Lang = "kk" | "ru";
export type { Dictionary };

/** Язык по умолчанию. Настройки браузера и геолокация намеренно не учитываются. */
export const defaultLang: Lang = "kk";
export const dictionaries: Record<Lang, Dictionary> = { kk, ru };
