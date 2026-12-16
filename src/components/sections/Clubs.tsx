"use client";

import { AnimatePresence, m } from "framer-motion";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { WhatsAppButton } from "@/components/ui/Buttons";
import { Divider } from "@/components/ui/Divider";
import { Deco, Shape } from "@/components/ui/Shapes";
import { useLang } from "@/lib/prefs";
import type { ShapeName } from "@/lib/shapes";

type ClubKey = "chess" | "english" | "taekwondo" | "dance";

type Club = {
  key: ClubKey;
  icon: string;
  shape: ShapeName;
  /** Акцентный оттенок в пределах синей палитры */
  accent: string;
  /** Форма самой «планеты» */
  tabShape: ShapeName;
  /** Место «планеты» на орбите (только десктоп) */
  orbit: string;
  pattern: ReactNode;
  extras: { name: string; place: string }[];
};

const clubs: Club[] = [
  {
    key: "chess",
    icon: "pawn",
    shape: "wave",
    accent: "var(--color-sky)",
    tabShape: "blob",
    orbit: "desk:left-0 desk:top-0",
    pattern: (
      <g fill="#fff">
        {Array.from({ length: 18 }, (_, i) => {
          const row = Math.floor(i / 3);
          return <rect key={i} x={((i % 3) * 2 + (row % 2)) * 50} y={row * 50} width="50" height="50" opacity="0.55" />;
        })}
      </g>
    ),
    extras: [
      { name: "bulb", place: "left-[13%] top-[14%] w-[17%]" },
      { name: "puzzle", place: "right-[12%] bottom-[13%] w-[17%]" },
    ],
  },
  {
    key: "english",
    icon: "abc2",
    shape: "cloud",
    accent: "var(--color-electric)",
    tabShape: "egg",
    orbit: "desk:right-0 desk:top-[3%]",
    pattern: (
      <g fill="#fff" opacity="0.6" fontFamily="var(--font-display)" fontWeight="800" fontSize="58">
        <text x="40" y="112" transform="rotate(-12 40 112)">A</text>
        <text x="222" y="92" transform="rotate(10 222 92)">B</text>
        <text x="30" y="216" transform="rotate(8 30 216)">C</text>
        <text x="228" y="236" transform="rotate(-10 228 236)">D</text>
      </g>
    ),
    extras: [
      { name: "books", place: "right-[14%] bottom-[10%] w-[19%]" },
      { name: "speech", place: "left-[40%] top-[7%] w-[19%]" },
    ],
  },
  {
    key: "taekwondo",
    icon: "gi",
    shape: "sunburst",
    accent: "var(--color-mist)",
    tabShape: "bean",
    orbit: "desk:left-[1%] desk:bottom-[2%]",
    pattern: (
      <g fill="none" stroke="var(--color-sky)" strokeWidth="13">
        <circle cx="150" cy="150" r="62" />
        <circle cx="150" cy="150" r="98" />
        <circle cx="150" cy="150" r="134" />
      </g>
    ),
    extras: [
      { name: "glowstar", place: "right-[11%] top-[13%] w-[18%]" },
      { name: "ball", place: "left-[14%] bottom-[12%] w-[14%]" },
    ],
  },
  {
    key: "dance",
    icon: "ballet",
    shape: "flower",
    accent: "#9fe3ff",
    tabShape: "circle",
    orbit: "desk:right-0 desk:bottom-0",
    pattern: (
      <g fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity="0.75">
        <path d="M10 90C70 30 110 150 170 90S260 40 300 90" />
        <path d="M0 160C60 100 100 220 160 160S250 110 300 160" />
        <path d="M10 230C70 170 110 290 170 230S260 180 300 230" />
      </g>
    ),
    extras: [
      { name: "notes", place: "left-[14%] top-[14%] w-[18%]" },
      { name: "blossom", place: "right-[14%] bottom-[12%] w-[17%]" },
    ],
  },
];

export function Clubs() {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const club = clubs[index];
  const text = t.clubs.items[club.key];

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (index + step + clubs.length) % clubs.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="clubs" aria-labelledby="clubs-title" className="section bg-royal text-white">
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        aria-hidden
        focusable="false"
        className="bg-scene pointer-events-none absolute inset-0 -z-10 size-full"
      >
        <path d="M-10 130C120 60 230 170 380 130S650 60 720 210S620 520 700 640S420 800 -10 720Z" fill="var(--royal-deep)" />
        <path d="M1450 90C1350 110 1340 230 1390 290S1410 420 1450 430Z" fill="var(--color-electric)" className="hidden desk:block" />
      </svg>

      <div className="wrap grid items-center gap-x-16 desk:grid-cols-[1.15fr_1fr] desk:grid-rows-[1fr_auto_auto_1fr]">
        <div className="desk:col-start-2 desk:row-start-2">
          <h2 id="clubs-title" className="h2">
            {t.clubs.title}
          </h2>
          <p id="clubs-hint" className="mt-1 text-[1.05rem] desk:mt-2 desk:text-[1.2rem]">
            {t.clubs.hint}
          </p>
        </div>

        <div className="relative mt-4 desk:col-start-1 desk:row-span-4 desk:row-start-1 desk:mt-0 desk:h-[35rem]">
          <svg
            viewBox="0 0 640 540"
            preserveAspectRatio="none"
            aria-hidden
            focusable="false"
            className="pointer-events-none absolute inset-0 hidden size-full desk:block"
          >
            <ellipse
              cx="320"
              cy="270"
              rx="252"
              ry="228"
              fill="none"
              stroke="var(--color-sky)"
              strokeWidth="2.5"
              strokeDasharray="2 11"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* На телефоне — сетка 2×2, на компьютере те же кнопки расставлены по орбите */}
          <div
            role="tablist"
            aria-labelledby="clubs-title"
            onKeyDown={onKeyDown}
            className="grid grid-cols-2 gap-2.5 desk:contents"
          >
            {clubs.map((c, i) => {
              const selected = i === index;
              return (
                <button
                  key={c.key}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`club-tab-${c.key}`}
                  aria-selected={selected}
                  aria-controls="club-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setIndex(i)}
                  className={`flex min-h-14 items-center gap-2 px-2.5 text-left leading-tight font-bold transition duration-200 desk:absolute desk:z-10 desk:size-[10.5rem] desk:flex-col desk:justify-center desk:gap-1 desk:rounded-full desk:bg-transparent! desk:px-5 desk:text-center desk:text-[1.1rem] desk:hover:scale-105 ${c.orbit} ${
                    i % 2 ? "rounded-[1.1rem_2rem_1.3rem_1.8rem]" : "rounded-[2rem_1.1rem_1.8rem_1.3rem]"
                  } ${selected ? "bg-white text-ink" : "bg-[var(--planet)] text-ink"}`}
                >
                  <Shape
                    name={c.tabShape}
                    className={`absolute inset-0 -z-10 hidden size-full transition-colors duration-200 desk:block ${
                      selected ? "text-white" : "text-[var(--planet)]"
                    }`}
                  />
                  <Deco name={c.icon} className="w-9 shrink-0 desk:w-[3.6rem]" />
                  <span className="min-w-0">{t.clubs.items[c.key].title}</span>
                </button>
              );
            })}
          </div>

          {/* Общая сцена: форма, узор и предметы меняются вместе с кружком */}
          <div className="relative mx-auto mt-4 h-[12.5rem] w-[15rem] md:h-[18rem] md:w-[21rem] desk:absolute desk:top-1/2 desk:left-1/2 desk:mt-0 desk:h-[20.5rem] desk:w-[20.5rem] desk:-translate-1/2">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={club.key}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.94, rotate: 4 }}
                transition={{ duration: 0.14 }}
              >
                <Shape name={club.shape} className="absolute inset-0 size-full translate-x-2 translate-y-2 text-ink" />
                <div
                  className="absolute inset-0"
                  style={{ clipPath: `url(#shape-${club.shape})`, background: club.accent }}
                >
                  <svg viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden className="bg-scene size-full">
                    {club.pattern}
                  </svg>
                </div>
                <Deco
                  name={club.icon}
                  className="absolute top-1/2 left-1/2 h-[58%] w-auto -translate-1/2"
                />
                {club.extras.map((x) => (
                  <Deco key={x.name} name={x.name} className={`absolute ${x.place}`} />
                ))}
              </m.div>
            </AnimatePresence>
          </div>
        </div>

        <div
          id="club-panel"
          role="tabpanel"
          aria-labelledby={`club-tab-${club.key}`}
          className="mt-4 text-center desk:col-start-2 desk:row-start-3 desk:mt-7 desk:text-left"
        >
          {/* Описания наложены в одну ячейку: высота не прыгает при переключении */}
          <div className="grid">
            {clubs.map((c, i) => {
              const item = t.clubs.items[c.key];
              return (
                <div
                  key={c.key}
                  aria-hidden={i !== index}
                  className={`col-start-1 row-start-1 transition duration-200 ${
                    i === index ? "opacity-100" : "invisible translate-y-2 opacity-0"
                  }`}
                >
                  <h3 className="text-[1.5rem] font-black desk:text-[2.3rem]">{item.title}</h3>
                  <p className="mt-2 desk:mt-4 desk:max-w-[34rem] desk:text-[1.3rem]">{item.text}</p>
                  <ul className="mt-3 flex flex-wrap justify-center gap-2 desk:mt-5 desk:justify-start">
                    {item.tags.map((tag, n) => (
                      <li
                        key={tag}
                        className={`px-3.5 py-1.5 font-semibold text-ink ${
                          ["bg-sky rounded-[1rem_1.4rem_0.9rem_1.3rem]", "bg-white rounded-[1.4rem_0.9rem_1.3rem_1rem]", "bg-electric rounded-[0.9rem_1.3rem_1rem_1.4rem]"][n]
                        }`}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <WhatsAppButton className="mt-5 desk:mt-8">{t.nav.enroll}</WhatsAppButton>
          <span className="sr-only" aria-live="polite">
            {text.title}
          </span>
        </div>
      </div>
      <Divider kind="drips" className="text-sky" />
    </section>
  );
}
