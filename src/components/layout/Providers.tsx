"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { useEffect, useLayoutEffect, type ReactNode } from "react";
import { useA11y, useLang } from "@/lib/prefs";
import { alignToHash, restorePosition } from "@/lib/scroll-anchor";

export function Providers({ children }: { children: ReactNode }) {
  const { lang, t } = useLang();
  const { a11y } = useA11y();

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
    root.removeAttribute("data-booting");
    restorePosition();
  }, [lang, t]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const put = (name: string, value: string | null) =>
      value === null ? root.removeAttribute(name) : root.setAttribute(name, value);
    put("data-size", a11y.size ? String(a11y.size) : null);
    put("data-contrast", a11y.contrast === "normal" ? null : a11y.contrast);
    put("data-noimg", a11y.images ? null : "");
    put("data-nomotion", a11y.motion ? null : "");
    restorePosition();
  }, [a11y]);

  // Прямая ссылка на секцию: после загрузки шрифтов высота могла измениться.
  // Если посетитель уже сам начал листать, не вмешиваемся.
  useEffect(() => {
    const navigation = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    // При обновлении страницы и кнопке «Назад» браузер сам возвращает прежнее место
    let mayAlign = !navigation || navigation.type === "navigate";
    const stop = () => {
      mayAlign = false;
    };
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }));
    if (mayAlign) alignToHash();
    void document.fonts.ready.then(() => {
      if (mayAlign) alignToHash();
      document.documentElement.setAttribute("data-smooth", "");
    });
    return () => events.forEach((e) => window.removeEventListener(e, stop));
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion={a11y.motion ? "user" : "always"}>{children}</MotionConfig>
    </LazyMotion>
  );
}
