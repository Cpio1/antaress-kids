"use client";

import type { ReactNode } from "react";
import { whatsappLink } from "@/config/site";
import { useLang } from "@/lib/prefs";
import { WhatsAppIcon } from "./icons";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2.5 px-5 py-2.5 text-center font-bold leading-tight transition duration-200 hover:-translate-y-0.5 active:translate-y-0";

/* Асимметричное скругление: кнопка похожа на гладкий камешек, а не на «таблетку». */
export const buttonStyles = {
  sun: `${base} rounded-[1.6rem_1.1rem_1.7rem_1rem] bg-sun text-ink outlined hover:brightness-105`,
  white: `${base} rounded-[1.1rem_1.7rem_1rem_1.6rem] bg-white text-royal outlined hover:bg-mist`,
  royal: `${base} rounded-[1.6rem_1.1rem_1.7rem_1rem] bg-royal text-white hover:brightness-110`,
  ghost: `${base} rounded-[1.1rem_1.7rem_1rem_1.6rem] border-2 border-white/70 text-white hover:bg-white/15`,
} as const;

export type ButtonTone = keyof typeof buttonStyles;

export function WhatsAppButton({
  tone = "sun",
  children,
  className = "",
}: {
  tone?: ButtonTone;
  children?: ReactNode;
  className?: string;
}) {
  const { lang, t } = useLang();
  return (
    <a
      href={whatsappLink(lang)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${buttonStyles[tone]} ${className}`}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      <span>
        {children ?? t.common.whatsapp}
        <span className="sr-only"> ({t.common.newTab})</span>
      </span>
    </a>
  );
}
