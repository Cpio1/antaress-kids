"use client";

import { Fragment } from "react";
import { WhatsAppButton, buttonStyles } from "@/components/ui/Buttons";
import { Deco, Shape, ShapedPhoto } from "@/components/ui/Shapes";
import { useLang } from "@/lib/prefs";
import type { ShapeName } from "@/lib/shapes";

const statShapes: { shape: ShapeName; tone: string }[] = [
  { shape: "star", tone: "text-royal" },
  { shape: "flower", tone: "text-electric" },
  { shape: "drop", tone: "text-royal" },
  { shape: "sunburst", tone: "text-electric" },
];

function Scene() {
  return (
    <svg
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      focusable="false"
      className="bg-scene pointer-events-none absolute inset-0 -z-10 size-full"
    >
      <path d="M760 -20C700 180 800 300 720 470S640 720 820 860H1500V-20Z" fill="var(--royal-deep)" />
      <path d="M1130 -60C1060 70 1180 150 1290 150S1480 230 1500 300V-60Z" fill="var(--color-electric)" />
      <path d="M-20 560C90 500 170 600 290 570S420 640 400 860H-20Z" fill="var(--royal-deep)" />
      <g fill="var(--color-sky)" className="hidden desk:block">
        <circle cx="70" cy="90" r="5" />
        <circle cx="610" cy="70" r="4" />
        <circle cx="690" cy="300" r="6" />
        <circle cx="40" cy="430" r="4" />
        <circle cx="1400" cy="430" r="5" />
      </g>
    </svg>
  );
}

function Photos() {
  const { t } = useLang();
  return (
    <div className="relative mx-auto h-[clamp(11rem,31svh,17rem)] w-full max-w-[25rem] md:h-[25rem] md:max-w-[38rem] [@media(max-height:620px)]:order-last desk:order-none! desk:h-[27.5rem] desk:max-w-[40rem]">
      {/* Орбиты вокруг главной фотографии */}
      <svg
        viewBox="0 0 640 440"
        preserveAspectRatio="none"
        aria-hidden
        focusable="false"
        className="pointer-events-none absolute inset-0 size-full"
      >
        <g fill="none" stroke="var(--color-sky)" strokeWidth="2.5" vectorEffect="non-scaling-stroke">
          <ellipse cx="320" cy="220" rx="306" ry="150" transform="rotate(-16 320 220)" />
          <ellipse
            cx="320"
            cy="220"
            rx="250"
            ry="196"
            strokeDasharray="3 12"
            strokeLinecap="round"
            transform="rotate(18 320 220)"
          />
        </g>
      </svg>

      <ShapedPhoto
        priority
        src="/images/kindergarten/peekaboo.webp"
        alt={t.hero.photoMain}
        shape="arch"
        focus="62% 50%"
        backing="text-electric"
        backingClass="-translate-x-[6%] translate-y-[3%] -rotate-3"
        className="absolute! bottom-[2%] left-[31%] h-[88%] w-[38%]"
      />
      <ShapedPhoto
        priority
        src="/images/activities/drawing-girl.webp"
        alt={t.hero.photoDraw}
        shape="flower"
        focus="14% 40%"
        backing="text-white"
        backingClass="rotate-12"
        className="absolute! top-[7%] left-[1%] h-[42%] w-[27%]"
      />
      <ShapedPhoto
        priority
        src="/images/gallery/running.webp"
        alt={t.hero.photoRun}
        shape="cloud"
        focus="46% 30%"
        backing="text-sky"
        backingClass="translate-x-[4%] translate-y-[6%]"
        className="absolute! right-0 bottom-[6%] h-[37%] w-[29%]"
      />

      <Deco name="rocket" eager drift className="absolute top-[2%] right-[8%] w-[19%] desk:w-[17%]" />
      <Deco name="planet" eager drift className="absolute bottom-[4%] left-[7%] w-[17%] desk:w-[15%]" />
      <Deco name="star" eager className="absolute top-[47%] right-[5%] w-[7%] rotate-12" />
      <Deco name="star" eager className="absolute top-[53%] left-[22%] w-[5%] -rotate-12" />
    </div>
  );
}

export function Hero() {
  const { t } = useLang();

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="section justify-between! bg-royal pb-0! text-white"
    >
      <Scene />
      <div className="wrap grid flex-1 items-center gap-3 desk:grid-cols-[1fr_1.02fr] desk:gap-8">
        <div className="text-center desk:text-left">
          <h1
            id="hero-title"
            className="text-[min(2.5rem,10.2vw)] font-black tracking-[-0.02em] desk:text-[4.3rem]"
          >
            {t.hero.title.map((line, i) => (
              <Fragment key={line}>
                <span className="relative inline-block">
                  {line}
                  {i === t.hero.accent && (
                    <svg
                      viewBox="0 0 300 18"
                      preserveAspectRatio="none"
                      aria-hidden
                      className="absolute -bottom-[0.16em] left-0 h-[0.2em] w-full"
                    >
                      <path
                        d="M4 12C80 2 200 2 296 9"
                        fill="none"
                        stroke="var(--color-sun)"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </span>{" "}
                {i < t.hero.title.length - 1 && <br />}
              </Fragment>
            ))}
          </h1>
          <p className="mx-auto mt-3 max-w-[34rem] text-[1rem] desk:mx-0 desk:mt-6 desk:text-[1.25rem]">
            {t.hero.subtitle}
          </p>
          <div className="mt-6 hidden gap-3 desk:flex">
            <WhatsAppButton className="px-7! text-[1.1rem]">{t.nav.enroll}</WhatsAppButton>
            <a href="#about" className={`${buttonStyles.ghost} px-7! text-[1.1rem]`}>
              {t.nav.about}
            </a>
          </div>
        </div>

        <Photos />

        <div className="grid grid-cols-[1.5fr_1fr] gap-2.5 desk:hidden">
          <WhatsAppButton className="px-3!">{t.nav.enroll}</WhatsAppButton>
          <a href="#about" className={`${buttonStyles.ghost} px-3!`}>
            {t.nav.about}
          </a>
        </div>
      </div>

      {/* Показатели стоят на облаке, которое переходит в следующую секцию */}
      <div className="relative mt-5 shrink-0 text-mist desk:mt-2">
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          aria-hidden
          focusable="false"
          className="block h-6 w-full desk:h-12"
        >
          <path
            d="M0 71V44C40 22 96 22 130 42C160 8 250 4 292 36C330 16 384 18 410 40C450 2 560 -2 606 34C640 20 690 22 716 42C760 10 850 8 890 38C930 20 980 22 1006 42C1050 0 1160 0 1204 36C1240 18 1290 20 1316 42C1350 20 1410 20 1440 40V71Z"
            fill="currentColor"
          />
        </svg>
        <div className="-mt-px bg-mist text-ink">
          <ul className="wrap grid grid-cols-[1fr_1.18fr] gap-x-2 gap-y-2 pr-[4.2rem]! pb-3 desk:flex desk:items-center desk:pr-[4.75rem]!">
            {t.hero.stats.map((s, i) => (
              <Fragment key={s.label}>
                {i > 0 && (
                  <li aria-hidden className="hidden flex-1 desk:block">
                    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="h-8 w-full text-electric">
                      <path
                        d={i % 2 ? "M4 6C34 4 60 26 96 24" : "M4 24C34 28 60 4 96 6"}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeDasharray="1 7"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </li>
                )}
                <li
                  className={`flex items-center gap-2 desk:gap-3 ${i % 2 ? "desk:translate-y-1" : "desk:-translate-y-2"}`}
                >
                  <span className="relative grid size-11 shrink-0 place-items-center desk:size-[4.2rem]">
                    <Shape name={statShapes[i].shape} className={`absolute inset-0 size-full ${statShapes[i].tone}`} />
                    <span
                      className={`font-display relative ${i === 2 ? "translate-y-1" : ""} text-[1.15rem] font-black desk:text-[1.6rem] ${
                        statShapes[i].tone === "text-royal" ? "text-white" : "text-ink"
                      }`}
                    >
                      {s.value}
                    </span>
                  </span>
                  <span className="text-[0.85rem] leading-tight font-bold desk:max-w-[9.5rem] desk:text-[1.1rem]">
                    {s.label}
                  </span>
                </li>
              </Fragment>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
