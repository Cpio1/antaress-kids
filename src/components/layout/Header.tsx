"use client";

import { Eye, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { sectionIds, site, whatsappLink } from "@/config/site";
import { useLang } from "@/lib/prefs";
import { useActiveSection } from "@/lib/useActiveSection";
import { Deco } from "@/components/ui/Shapes";
import { WhatsAppButton, buttonStyles } from "@/components/ui/Buttons";
import { AccessibilityPanel } from "./AccessibilityPanel";
import { Logo } from "./Logo";

const iconButton =
  "grid size-11 shrink-0 place-items-center rounded-[45%_55%_50%_50%] text-royal transition duration-200 hover:bg-mist aria-expanded:bg-royal aria-expanded:text-white";

function LanguageSwitch() {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="flex shrink-0 rounded-[1.2rem_1rem_1.2rem_0.9rem] bg-mist p-1 text-sm font-bold"
    >
      {(
        [
          ["kk", "KZ", "Қазақша"],
          ["ru", "RU", "Русский"],
        ] as const
      ).map(([code, label, name]) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={`${label}, ${name}`}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`min-h-9 min-w-9 rounded-[1rem_0.8rem_1rem_0.7rem] px-1.5 transition duration-200 ${
            lang === code ? "bg-royal text-white" : "text-ink hover:bg-white"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { lang, t } = useLang();
  const active = useActiveSection();
  const [panel, setPanel] = useState<"none" | "menu" | "a11y">("none");
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const eyeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (panel === "none") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setPanel("none");
      (panel === "menu" ? menuButton : eyeButton).current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setPanel("none");
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [panel]);

  return (
    <header ref={header} className="fixed inset-x-0 top-0 z-40 h-[var(--header)] bg-white text-ink">
      <a
        href="#main"
        className="absolute top-2 left-2 z-10 -translate-y-20 rounded-xl bg-ink px-4 py-2 text-white focus:translate-y-0"
      >
        {t.nav.skip}
      </a>

      <div className="mx-auto flex h-full max-w-[94rem] items-center justify-between gap-2 px-3 desk:px-6">
        <Logo />

        <nav aria-label={t.nav.label} className="hidden widenav:block">
          <ul className="flex items-center">
            {sectionIds.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`group relative block px-2.5 py-2 text-[0.98rem] font-semibold whitespace-nowrap transition duration-200 hover:text-royal ${
                    active === id ? "text-royal" : ""
                  }`}
                >
                  {t.nav[id]}
                  {/* Активный пункт обведён орбитой со спутником */}
                  <svg
                    viewBox="0 0 100 40"
                    preserveAspectRatio="none"
                    aria-hidden
                    className={`absolute inset-x-0 -inset-y-0.5 h-[calc(100%+0.25rem)] w-full transition-opacity duration-200 ${
                      active === id ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <ellipse
                      cx="50"
                      cy="20"
                      rx="48.5"
                      ry="17"
                      fill="none"
                      stroke="var(--color-electric)"
                      strokeWidth="2"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                  <span
                    aria-hidden
                    className={`absolute top-0.5 right-[18%] size-2 rounded-full bg-sun ring-2 ring-white transition-opacity duration-200 ${
                      active === id ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 desk:gap-2">
          <LanguageSwitch />
          <button
            ref={eyeButton}
            type="button"
            aria-label={t.a11y.open}
            title={t.a11y.title}
            aria-expanded={panel === "a11y"}
            aria-controls="a11y-panel"
            onClick={() => setPanel(panel === "a11y" ? "none" : "a11y")}
            className={iconButton}
          >
            <Eye className="size-6" aria-hidden />
          </button>
          <a
            href={whatsappLink(lang)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.nav.enroll} (${t.common.newTab})`}
            className={`${buttonStyles.royal} hidden! min-h-11! px-4! md:inline-flex!`}
          >
            {t.nav.enrollShort}
          </a>
          <button
            ref={menuButton}
            type="button"
            aria-label={panel === "menu" ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={panel === "menu"}
            aria-controls="mobile-menu"
            onClick={() => setPanel(panel === "menu" ? "none" : "menu")}
            className={`${iconButton} widenav:hidden`}
          >
            {panel === "menu" ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      {panel === "a11y" && <AccessibilityPanel onClose={() => setPanel("none")} />}

      {panel === "menu" && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100dvh-var(--header))] overflow-y-auto overscroll-contain bg-royal px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-white widenav:hidden"
        >
          <nav aria-label={t.nav.label} className="mx-auto max-w-[40rem]">
            <ul className="relative">
              {/* Пункты меню — звёзды одного созвездия */}
              <span aria-hidden className="absolute top-6 bottom-6 left-[0.95rem] border-l-2 border-dashed border-sky" />
              {sectionIds.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setPanel("none")}
                    aria-current={active === id ? "true" : undefined}
                    className="font-display flex min-h-13 items-center gap-4 text-[1.2rem] font-bold"
                  >
                    <span className="relative grid size-8 shrink-0 place-items-center rounded-full bg-royal">
                      {active === id ? (
                        <Deco name="star" className="size-8" eager />
                      ) : (
                        <span className="size-3 rounded-full bg-sky" />
                      )}
                    </span>
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid gap-2.5 min-[22rem]:grid-cols-[1.4fr_1fr]">
              <WhatsAppButton>{t.nav.enroll}</WhatsAppButton>
              <a href={site.phone.href} className={buttonStyles.ghost}>
                <Phone className="size-5 shrink-0" aria-hidden />
                {t.common.call}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
