"use client";

import {
  CalendarDays,
  ExternalLink,
  FileBadge,
  FileCheck,
  FileText,
  Files,
  GraduationCap,
  ScrollText,
  type LucideIcon,
} from "lucide-react";
import { WhatsAppButton } from "@/components/ui/Buttons";
import { Divider } from "@/components/ui/Divider";
import { Reveal } from "@/components/ui/Reveal";
import { Deco } from "@/components/ui/Shapes";
import { documentCategories, documents, type DocumentCategory } from "@/config/documents";
import { documentHref } from "@/lib/documents";
import { useLang } from "@/lib/prefs";

/* Папки разных цветов, язычок у каждой на своём месте. */
const folders: Record<DocumentCategory, { icon: LucideIcon; body: string; tab: string; tilt: string }> = {
  charter: { icon: ScrollText, body: "bg-royal text-white", tab: "left-4", tilt: "desk:-rotate-2" },
  registration: { icon: FileBadge, body: "bg-white text-ink", tab: "left-1/3", tilt: "desk:translate-y-4 desk:rotate-1" },
  programs: { icon: GraduationCap, body: "bg-sky text-ink", tab: "right-5", tilt: "desk:rotate-2" },
  plans: { icon: CalendarDays, body: "bg-sky text-ink", tab: "right-1/4", tilt: "desk:rotate-1" },
  assessment: { icon: FileCheck, body: "bg-royal text-white", tab: "left-5", tilt: "desk:translate-y-4 desk:-rotate-1" },
  other: { icon: Files, body: "bg-white text-ink", tab: "left-1/4", tilt: "desk:-rotate-2" },
};

export function Documents() {
  const { lang, t } = useLang();

  return (
    <section id="documents" aria-labelledby="documents-title" className="section bg-electric">
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        aria-hidden
        focusable="false"
        className="bg-scene pointer-events-none absolute inset-0 -z-10 hidden size-full desk:block"
      >
        <path d="M-10 70C110 10 300 50 345 160S310 240 360 330S470 560 320 640S120 620 -10 720Z" fill="var(--color-sky)" />
        <path d="M1450 420C1370 420 1320 500 1350 580S1410 700 1450 700Z" fill="var(--color-sky)" />
      </svg>

      <div className="wrap grid items-center gap-5 desk:grid-cols-[0.62fr_1fr] desk:gap-20">
        <Reveal from="left">
          <div className="flex items-center gap-4 desk:block">
            <Deco name="folder" className="hidden w-32 desk:mb-5 desk:block" />
            <h2 id="documents-title" className="h2 flex-1">
              {t.documents.title}
            </h2>
            <Deco name="folder" className="w-14 desk:hidden" />
          </div>
          <p className="mt-2 desk:mt-4 desk:text-[1.25rem]">{t.documents.text}</p>
          {documents.length === 0 && (
            <p className="mt-2 font-semibold desk:mt-3 desk:text-[1.25rem]">{t.documents.emptyText}</p>
          )}
          <WhatsAppButton tone="royal" className="mt-4 hidden! desk:mt-7 desk:inline-flex!">
            {t.documents.ask}
          </WhatsAppButton>
        </Reveal>

        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 pt-3 md:grid-cols-3 desk:grid-cols-3 desk:gap-x-8 desk:gap-y-14">
          {documentCategories.map((category, i) => {
            const { icon: Icon, body, tab, tilt } = folders[category];
            const files = documents.filter((d) => d.category === category);
            return (
              <li key={category} className={tilt}>
                <Reveal delay={(i % 3) * 0.05} className="relative h-full">
                  <span aria-hidden className={`absolute -top-3 h-8 w-2/5 rounded-[1rem_1.3rem_0_0] desk:-top-5 desk:h-12 ${tab} ${body}`} />
                  <div
                    className={`outlined relative flex h-full min-h-[7.6rem] flex-col justify-between gap-2 p-3.5 max-[350px]:p-2.5 desk:min-h-[13rem] desk:p-6 ${body} ${
                      i % 2 ? "rounded-[1.2rem_1.8rem_2.6rem_1.4rem]" : "rounded-[1.8rem_1.2rem_1.4rem_2.6rem]"
                    }`}
                  >
                    <Icon className="size-8 desk:size-14" strokeWidth={1.7} aria-hidden />
                    <div>
                      <h3 className="font-sans! text-[1rem] leading-tight font-bold desk:text-[1.3rem]">
                        {t.documents.categories[category]}
                      </h3>
                      {files.length > 0 && (
                        <ul className="mt-2 grid gap-1">
                          {files.map((d) => (
                            <li key={d.url}>
                              <a
                                href={documentHref(d.url)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex min-h-11 items-center gap-2 underline underline-offset-4"
                              >
                                <FileText className="size-4 shrink-0" aria-hidden />
                                <span className="min-w-0 flex-1 wrap-break-word">{d.title[lang]}</span>
                                <ExternalLink className="size-4 shrink-0" aria-hidden />
                                <span className="sr-only">({t.common.newTab})</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <WhatsAppButton tone="royal" className="justify-self-center desk:hidden!">
          {t.documents.ask}
        </WhatsAppButton>
      </div>
      <Divider kind="slope" className="text-royal" />
    </section>
  );
}
