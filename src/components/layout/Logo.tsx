"use client";

import { useLang } from "@/lib/prefs";
import { shapes } from "@/lib/shapes";

/** Логотип: звезда с орбитой и двухстрочное название. */
export function Logo() {
  const { t } = useLang();
  return (
    <a href="#home" aria-label={t.nav.home} className="flex shrink-0 items-center gap-2 rounded-2xl">
      <svg viewBox="0 0 48 48" className="size-11 max-[350px]:size-9" aria-hidden focusable="false">
        <g transform="rotate(-24 24 24)" fill="none" strokeWidth="2.6" strokeLinecap="round">
          <path d="M3 24a21 8 0 0 1 42 0" stroke="var(--color-electric)" />
        </g>
        <g transform="translate(8 7) scale(32)">
          <path d={shapes.star} fill="var(--color-royal)" />
        </g>
        <path d="M18.5 22.500v2M29.5 22.500v2M19.5 28.500q4.5 4 9 0" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <g transform="rotate(-24 24 24)" fill="none" strokeWidth="2.6" strokeLinecap="round">
          <path d="M45 24a21 8 0 0 1-13 7.3" stroke="var(--color-electric)" />
          <path d="M3 24a21 8 0 0 0 13 7.3" stroke="var(--color-electric)" />
          <circle cx="40" cy="28.5" r="2.6" fill="var(--color-sun)" />
        </g>
      </svg>
      <span className="font-display leading-none">
        <span className="block text-[1.4rem] max-[350px]:text-[1.25rem] font-black tracking-[0.01em] text-royal">ANTARESS</span>
        <span className="mt-0.5 flex items-center gap-1.5 text-[0.82rem] font-black tracking-[0.14em] text-ink">
          KIDS-2
          <span className="h-[3px] w-8 rounded-full bg-electric" />
        </span>
      </span>
    </a>
  );
}
