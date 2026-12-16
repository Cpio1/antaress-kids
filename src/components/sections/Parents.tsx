"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, Phone } from "lucide-react";
import { useState } from "react";
import { WhatsAppButton, buttonStyles } from "@/components/ui/Buttons";
import { Divider } from "@/components/ui/Divider";
import { Deco, Shape } from "@/components/ui/Shapes";
import { site } from "@/config/site";
import { useLang } from "@/lib/prefs";
import type { ShapeName } from "@/lib/shapes";

type TopicKey = "admission" | "papers" | "adaptation" | "advice" | "routine" | "faq" | "contact";

const topics: { key: TopicKey; icon: string; shape: ShapeName; tone: string; shift: string }[] = [
  { key: "admission", icon: "house", shape: "blob", tone: "text-sky", shift: "desk:ml-0" },
  { key: "papers", icon: "clipboard", shape: "leaf", tone: "text-electric", shift: "desk:ml-5" },
  { key: "adaptation", icon: "teddy", shape: "flower", tone: "text-sky", shift: "desk:ml-9" },
  { key: "advice", icon: "bulb", shape: "cloud", tone: "text-electric", shift: "desk:ml-11" },
  { key: "routine", icon: "moon", shape: "sunburst", tone: "text-sky", shift: "desk:ml-9" },
  { key: "faq", icon: "speech", shape: "drop", tone: "text-electric", shift: "desk:ml-5" },
  { key: "contact", icon: "phone", shape: "petals5", tone: "text-sky", shift: "desk:ml-0" },
];

function TopicBody({ topic }: { topic: TopicKey }) {
  const { t } = useLang();
  const { text, points } = t.parents.topics[topic];
  return (
    <>
      {text && <p>{text}</p>}
      {points.length > 0 && (
        <ul className="mt-3 grid gap-2.5 desk:mt-5 desk:gap-3.5">
          {points.map((p) => (
            <li key={p} className="flex gap-3">
              <Shape name="star" className="mt-[0.15em] size-[1.15em] shrink-0 text-sun" />
              {p}
            </li>
          ))}
        </ul>
      )}
      {topic === "faq" && (
        <dl className="grid gap-3 desk:gap-4">
          {t.parents.faq.map((f) => (
            <div key={f.q}>
              <dt className="font-bold">{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="mt-4 flex flex-wrap gap-2.5 desk:mt-7">
        <WhatsAppButton />
        {topic === "contact" && (
          <a href={site.phone.href} className={buttonStyles.ghost}>
            <Phone className="size-5 shrink-0" aria-hidden />
            {t.common.call}
          </a>
        )}
      </div>
    </>
  );
}

export function Parents() {
  const { t } = useLang();
  const [active, setActive] = useState<TopicKey>("admission");
  // На телефоне открытый пункт можно свернуть, на компьютере всегда показан один из них
  const [collapsed, setCollapsed] = useState(false);
  const current = topics.find((x) => x.key === active)!;

  return (
    <section id="parents" aria-labelledby="parents-title" className="section bg-mist">
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        aria-hidden
        focusable="false"
        className="bg-scene pointer-events-none absolute inset-0 -z-10 size-full"
      >
        <path d="M1450 50C1380 20 1230 40 1180 110S1270 200 1340 190S1420 230 1450 220Z" fill="var(--color-sky)" />
        <path d="M-10 520C80 500 150 560 130 650S60 780 -10 800Z" fill="var(--color-sky)" />
      </svg>

      <div className="wrap">
        <h2 id="parents-title" className="h2 text-royal">
          {t.parents.title}
        </h2>
        <p className="mt-1 desk:mt-2 desk:text-[1.2rem]">{t.parents.intro}</p>

        {/* Телефон: раскрывающиеся блоки */}
        <ul className="mt-4 grid gap-2 desk:hidden">
          {topics.map((topic, i) => {
            const open = active === topic.key && !collapsed;
            return (
              <li
                key={topic.key}
                className={`overflow-hidden transition-colors duration-200 ${
                  i % 2 ? "rounded-[1.2rem_2.2rem_1.4rem_2rem]" : "rounded-[2.2rem_1.2rem_2rem_1.4rem]"
                } ${open ? "bg-royal text-white" : "outlined bg-white"}`}
              >
                <h3 className="font-sans!">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`topic-${topic.key}`}
                    onClick={() => {
                      setCollapsed(open);
                      setActive(topic.key);
                    }}
                    className="flex min-h-13 w-full items-center gap-3 px-3 py-1 text-left font-bold -outline-offset-4!"
                  >
                    <span className="relative grid size-10 shrink-0 place-items-center">
                      <Shape name={topic.shape} className={`absolute inset-0 size-full ${topic.tone}`} />
                      <Deco name={topic.icon} className="relative w-6" />
                    </span>
                    <span className="flex-1">{t.parents.topics[topic.key].title}</span>
                    <ChevronDown
                      aria-hidden
                      className={`size-5 shrink-0 transition duration-200 ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={`topic-${topic.key}`}
                  className={`grid transition-[grid-template-rows] duration-250 ${
                    open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="px-4 pt-1 pb-4">
                      <TopicBody topic={topic.key} />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Десктоп: темы изогнуты дугой вокруг большой фигуры с ответом */}
        <div className="mt-5 hidden grid-cols-[27rem_1fr] items-center gap-8 desk:grid">
          <ul className="grid gap-1.5">
            {topics.map((topic) => {
              const open = active === topic.key;
              return (
                <li key={topic.key} className={topic.shift}>
                  <button
                    type="button"
                    aria-pressed={open}
                    aria-controls="topic-panel"
                    onClick={() => {
                      setActive(topic.key);
                      setCollapsed(false);
                    }}
                    className={`flex min-h-[3.8rem] w-[25rem] items-center gap-3.5 rounded-[2rem_1.4rem_2.2rem_1.2rem] px-3 text-left text-[1.1rem] leading-tight font-bold transition duration-200 ${
                      open ? "translate-x-3 bg-royal text-white" : "hover:translate-x-1.5 hover:bg-white"
                    }`}
                  >
                    <span className="relative grid size-[3.1rem] shrink-0 place-items-center">
                      <Shape name={topic.shape} className={`absolute inset-0 size-full ${topic.tone}`} />
                      <Deco name={topic.icon} className="relative w-[1.9rem]" />
                    </span>
                    {t.parents.topics[topic.key].title}
                  </button>
                </li>
              );
            })}
          </ul>

          <div id="topic-panel" aria-live="polite" className="relative min-h-[30rem] text-white">
            <Shape name="wave" className="absolute inset-0 size-full translate-x-[1%] translate-y-[2%] rotate-1 text-electric" />
            <Shape name="wave" className="absolute inset-0 size-full text-royal" />
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={active}
                className="relative grid min-h-[30rem] grid-cols-[1fr_11rem] items-center gap-6 py-12 pr-14 pl-20"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.14 }}
              >
                <div className="text-[1.2rem]">
                  <h3 className="mb-4 text-[1.9rem] font-black">{t.parents.topics[active].title}</h3>
                  <TopicBody topic={active} />
                </div>
                <div className="relative grid size-44 place-items-center">
                  <Shape name={current.shape} className="absolute inset-0 size-full text-sky" />
                  <Deco name={current.icon} className="relative w-28" />
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <Divider kind="scallop" className="text-electric" />
    </section>
  );
}
