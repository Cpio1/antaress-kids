"use client";

import { Divider } from "@/components/ui/Divider";
import { Reveal } from "@/components/ui/Reveal";
import { Deco, Shape, ShapedPhoto } from "@/components/ui/Shapes";
import { useLang } from "@/lib/prefs";
import type { ShapeName } from "@/lib/shapes";

type ItemKey = "growth" | "kazakh" | "creative" | "sport" | "social" | "school";

/* Каждому направлению — своя форма, цвет и сдвиг, чтобы список читался как россыпь, а не таблица. */
const items: { key: ItemKey; icon: string; shape: ShapeName; tone: string; shift: string }[] = [
  { key: "growth", icon: "puzzle", shape: "blob", tone: "text-sky", shift: "" },
  { key: "kazakh", icon: "openbook", shape: "cloud", tone: "text-royal", shift: "desk:translate-y-5" },
  { key: "creative", icon: "palette", shape: "drop", tone: "text-electric", shift: "" },
  { key: "sport", icon: "ball", shape: "sunburst", tone: "text-sky", shift: "desk:translate-y-5" },
  { key: "social", icon: "teddy", shape: "petals5", tone: "text-royal", shift: "" },
  { key: "school", icon: "backpack", shape: "leaf", tone: "text-electric", shift: "desk:translate-y-5" },
];

export function About() {
  const { t } = useLang();

  return (
    <section id="about" aria-labelledby="about-title" className="section bg-mist">
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        aria-hidden
        focusable="false"
        className="bg-scene pointer-events-none absolute inset-0 -z-10 hidden size-full desk:block"
      >
        <path
          d="M-10 60C120 -20 300 40 400 30S640 130 600 300S690 560 560 680S250 720 -10 800Z"
          fill="var(--color-royal)"
        />
        <path d="M1450 50C1390 40 1330 90 1350 150S1420 200 1450 200Z" fill="var(--color-sky)" />
      </svg>

      <div className="wrap grid items-center gap-5 desk:grid-cols-[0.72fr_1fr] desk:gap-16">
        {/* Мобильный заголовок стоит над фото, десктопный — в правой колонке */}
        <div className="desk:hidden">
          <h2 className="h2 text-royal">{t.about.title}</h2>
          <p className="font-display mt-1.5 text-[1.05rem] font-bold">{t.about.lead}</p>
          <p className="mt-1.5">{t.about.text}</p>
        </div>

        <Reveal from="left" className="relative h-[13rem] desk:h-[34rem]">
          <svg
            viewBox="0 0 400 300"
            preserveAspectRatio="none"
            aria-hidden
            focusable="false"
            className="bg-scene pointer-events-none absolute inset-y-0 left-1/2 h-full w-screen -translate-x-1/2 desk:hidden"
          >
            <path d="M0 60C80 5 160 70 240 35S360 10 400 45V240C320 300 240 235 160 262S50 300 0 250Z" fill="var(--color-royal)" />
          </svg>
          <ShapedPhoto
            src="/images/gallery/friends.webp"
            alt={t.about.photoFriends}
            shape="bean"
            focus="44% 30%"
            backing="text-sky"
            backingClass="-translate-x-[3%] translate-y-[3%] -rotate-6"
            className="absolute! top-[4%] left-[2%] h-[88%] w-[54%] desk:top-[1%] desk:left-[2%] desk:h-[58%] desk:w-[84%]"
          />
          <ShapedPhoto
            src="/images/gallery/laughing-boy.webp"
            alt={t.about.photoLaugh}
            shape="egg"
            focus="20% 20%"
            backing="text-electric"
            backingClass="translate-x-[5%] rotate-6"
            className="absolute! right-[3%] bottom-[6%] h-[80%] w-[34%] desk:right-[6%] desk:bottom-0 desk:h-[40%] desk:w-[44%]"
          />
          <Deco name="kite" drift className="absolute bottom-[9%] left-[10%] hidden w-[20%] desk:block" />
          <Deco name="cloud" drift className="absolute bottom-0 left-[51%] w-[12%] desk:bottom-[1%] desk:left-[31%] desk:w-[14%]" />
        </Reveal>

        <div>
          <div className="hidden desk:block">
            <h2 id="about-title" className="h2 text-royal">
              {t.about.title}
            </h2>
            <p className="font-display mt-3 text-[1.5rem] font-bold">{t.about.lead}</p>
            <p className="mt-3 max-w-[42rem] text-[1.15rem]">{t.about.text}</p>
          </div>

          <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2 desk:mt-5 desk:gap-y-5">
            {items.map(({ key, icon, shape, tone, shift }, i) => (
              <li key={key} className={shift}>
                <Reveal delay={(i % 2) * 0.06} className="flex items-center gap-3.5 desk:gap-4">
                  <span className="relative grid size-15 shrink-0 place-items-center desk:size-[5.4rem]">
                    <Shape name={shape} className={`absolute inset-0 size-full ${tone}`} />
                    <Deco name={icon} className="relative w-[62%]" />
                  </span>
                  <div>
                    <h3 className="text-[0.98rem] font-bold desk:text-[1.12rem]">{t.about.items[key].title}</h3>
                    <p className="mt-1 text-[0.95rem] leading-snug desk:text-[1.05rem]">
                      {t.about.items[key].text}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Divider kind="wave" className="text-electric" />
    </section>
  );
}
