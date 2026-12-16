"use client";

import { useSyncExternalStore } from "react";
import { defaultLang, dictionaries, type Dictionary, type Lang } from "@/i18n";
import { holdPosition } from "./scroll-anchor";
import { A11Y_KEY, LANG_KEY, defaultA11y, type A11y } from "./prefs-shared";

/**
 * Небольшое хранилище поверх localStorage. Сервер и первый рендер всегда получают
 * значение по умолчанию, поэтому гидратация проходит без расхождений.
 */
function createStore<T>(key: string, fallback: T, parse: (raw: string) => T, print: (v: T) => string) {
  let value: T | undefined;
  const listeners = new Set<() => void>();

  const get = (): T => {
    if (value === undefined) {
      value = fallback;
      try {
        const raw = localStorage.getItem(key);
        if (raw !== null) value = parse(raw);
      } catch {
        // localStorage недоступен (приватный режим): работаем без сохранения
      }
    }
    return value;
  };

  return {
    get,
    set(next: T) {
      holdPosition();
      value = next;
      try {
        localStorage.setItem(key, print(next));
      } catch {
        // см. выше
      }
      listeners.forEach((l) => l());
    },
    subscribe(l: () => void) {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
    fallback: () => fallback,
  };
}

const langStore = createStore<Lang>(
  LANG_KEY,
  defaultLang,
  (raw) => (raw === "ru" || raw === "kk" ? raw : defaultLang),
  (v) => v,
);

const a11yStore = createStore<A11y>(
  A11Y_KEY,
  defaultA11y,
  (raw) => ({ ...defaultA11y, ...(JSON.parse(raw) as Partial<A11y>) }),
  JSON.stringify,
);

export function useLang(): { lang: Lang; t: Dictionary; setLang: (l: Lang) => void } {
  const lang = useSyncExternalStore(langStore.subscribe, langStore.get, langStore.fallback);
  return { lang, t: dictionaries[lang], setLang: langStore.set };
}

export function useA11y(): { a11y: A11y; setA11y: (patch: Partial<A11y>) => void; reset: () => void } {
  const a11y = useSyncExternalStore(a11yStore.subscribe, a11yStore.get, a11yStore.fallback);
  return {
    a11y,
    setA11y: (patch) => a11yStore.set({ ...a11yStore.get(), ...patch }),
    reset: () => a11yStore.set(defaultA11y),
  };
}
