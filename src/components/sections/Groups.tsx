"use client";

import { UtensilsCrossed } from "lucide-react";
import { buttonStyles } from "@/components/ui/Buttons";
import { Divider } from "@/components/ui/Divider";
import { Reveal } from "@/components/ui/Reveal";
import { Deco, Shape } from "@/components/ui/Shapes";
import { site } from "@/config/site";
import { asset } from "@/lib/asset";
import { useLang } from "@/lib/prefs";

/* Шесть звёзд дугой — по одной на группу. Названий у групп нет, поэтому и подписей нет. */
function SixStars() {
  const lift = ["translate-y-1.5 desk:translate-y-4", "translate-y-0.5 desk:translate-y-1.5", "", "", "translate-y-0.5 desk:translate-y-1.5", "translate-y-1.5 desk:translate-y-4"];
  return (
    <div aria-hidden className="flex items-start gap-1.5 desk:gap-3">
      {lift.map((cls, i) => (
        <Deco key={i} name={i === 2 ? "glowstar" : "star"} className={`w-8 desk:w-12 ${cls}`} />
      ))}
    </div>
  );
}

const food: { name: string; place: string }[] = [
  { name: "bowl", place: "left-1/2 top-[-5%] -translate-x-1/2 w-[25%]" },
  { name: "strawberry", place: "right-[10%] top-[8%] w-[15%]" },
  { name: "milk", place: "right-[-5%] top-[38%] w-[22%]" },
  { name: "banana", place: "right-[9%] bottom-[8%] w-[17%]" },
  { name: "salad", place: "left-1/2 bottom-[-6%] -translate-x-1/2 w-[25%]" },
  { name: "carrot", place: "left-[9%] bottom-[8%] w-[16%]" },
  { name: "bread", place: "left-[-5%] top-[38%] w-[22%]" },
  { name: "apple", place: "left-[10%] top-[7%] w-[16%]" },
];

export function Groups() {
  const { t } = useLang();

  return (
    <section id="groups" aria-labelledby="groups-title" className="section bg-electric">
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        aria-hidden
        focusable="false"
        className="bg-scene pointer-events-none absolute inset-0 -z-10 size-full"
      >
        <path d="M1450 50C1330 10 1110 30 1000 130S960 270 880 420S900 720 980 810H1450Z" fill="var(--color-sky)" />
        <path d="M-10 640C60 560 150 600 190 700S120 810 -10 810Z" fill="var(--color-sky)" />
      </svg>

      <div className="wrap">
        <h2 id="groups-title" className="h2 text-center desk:text-left">
          {t.groups.title}
        </h2>

        <div className="mt-4 grid items-center gap-8 desk:mt-5 desk:grid-cols-[1.12fr_1fr] desk:gap-20">
          {/* Группы */}
          <Reveal from="left">
            <div className="flex items-center justify-between gap-3 desk:justify-start desk:gap-8">
              <h3 className="text-[1.9rem] font-black whitespace-nowrap desk:text-[3.2rem]">{t.groups.groupsTitle}</h3>
              <SixStars />
            </div>
            <p className="mt-2 font-semibold desk:mt-4 desk:text-[1.2rem]">{t.groups.groupsText}</p>

            {/* Две планеты разного размера — две возрастные категории */}
            <ul
              aria-label={t.groups.agesLabel}
              className="relative mt-4 flex items-center justify-around gap-4 desk:mt-5 desk:justify-start desk:gap-14"
            >
              <svg
                viewBox="0 0 600 240"
                preserveAspectRatio="none"
                aria-hidden
                focusable="false"
                className="pointer-events-none absolute inset-0 hidden size-full desk:block desk:w-[42rem]"
              >
                <path
                  d="M170 200C215 200 215 60 270 60"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3"
                  strokeDasharray="2 11"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <li className="relative grid size-[9.2rem] shrink-0 place-items-center desk:size-[14rem]">
                <Shape name="petals5" className="absolute inset-0 size-full text-white" />
                <span className="relative flex flex-col items-center">
                  <Deco name="baby" className="w-12 desk:w-20" />
                  <span className="font-display mt-1 text-[1.15rem] font-black text-ink desk:text-[1.75rem]">{t.groups.ages[0]}</span>
                  <span className="leading-none font-bold">{t.groups.ageUnit}</span>
                </span>
              </li>
              <li className="relative grid size-[10.6rem] shrink-0 place-items-center text-white desk:size-[17rem]">
                <Shape name="sunburst" className="absolute inset-0 size-full text-royal" />
                <span className="relative flex flex-col items-center">
                  <span className="flex">
                    <Deco name="girl" className="w-13 desk:w-22" />
                    <Deco name="boy" className="w-13 desk:w-22" />
                  </span>
                  <span className="font-display mt-1 text-[1.3rem] font-black desk:text-[2rem]">{t.groups.ages[1]}</span>
                  <span className="leading-none font-bold">{t.groups.ageUnit}</span>
                </span>
              </li>
            </ul>

            <div className="mt-4 flex items-center gap-4 desk:mt-5 desk:gap-5">
              <span className="relative grid h-14 w-19 shrink-0 place-items-center desk:h-20 desk:w-27">
                <Shape name="cloud" className="absolute inset-0 size-full text-white" />
                <Deco name="openbook" className="relative w-9 desk:w-13" />
              </span>
              <div>
                <p className="text-[1.05rem] leading-tight font-bold desk:text-[1.3rem]">{t.groups.language}</p>
                <p className="mt-0.5 desk:text-[1.08rem]">{t.groups.note}</p>
              </div>
            </div>
          </Reveal>

          {/* Питание: тарелка, вокруг которой разложена еда */}
          <Reveal from="right" className="flex flex-col items-center">
            <div className="relative grid aspect-square w-[15.5rem] place-items-center desk:w-[27rem]">
              <span aria-hidden className="absolute inset-[4%] rounded-full bg-royal" />
              <span aria-hidden className="absolute inset-[9%] rounded-full bg-white" />
              <span aria-hidden className="absolute inset-[16%] rounded-full border-2 border-dashed border-electric" />
              <div className="relative max-w-[56%] text-center">
                <p className="font-display text-[3.2rem] leading-none font-black text-royal desk:text-[6rem]">
                  {t.groups.mealsCount}
                </p>
                <h3 className="mt-1 text-[0.9rem] font-bold desk:text-[1.35rem]">{t.groups.mealsTitle}</h3>
              </div>
              {food.map((f) => (
                <Deco key={f.name} name={f.name} className={`absolute ${f.place}`} />
              ))}
            </div>
            <p className="mt-5 max-w-[26rem] text-center font-semibold desk:mt-6 desk:text-[1.1rem]">{t.groups.mealsText}</p>
            {site.menuUrl && (
              <a
                href={asset(site.menuUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonStyles.royal} mt-3`}
              >
                <UtensilsCrossed className="size-5" aria-hidden />
                {t.groups.menu}
                <span className="sr-only"> ({t.common.newTab})</span>
              </a>
            )}
          </Reveal>
        </div>
      </div>
      <Divider kind="arc" className="text-royal" />
    </section>
  );
}
