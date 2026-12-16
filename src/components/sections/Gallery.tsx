"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, ZoomIn } from "lucide-react";
import { useRef, useState } from "react";
import { Divider } from "@/components/ui/Divider";
import { Deco, Shape, ShapedPhoto } from "@/components/ui/Shapes";
import { gallery, galleryCategories, type GalleryCategory, type GalleryItem } from "@/config/gallery";
import { useLang } from "@/lib/prefs";
import type { ShapeName } from "@/lib/shapes";
import { Lightbox } from "./Lightbox";

const PER_PAGE = 5;
const usedCategories = galleryCategories.filter((c) => gallery.some((i) => i.category === c));
const hasStock = gallery.some((i) => i.stock);

const frames: { shape: ShapeName; backing: string; backingClass: string; place: string }[] = [
  { shape: "bean", backing: "text-royal", backingClass: "-translate-x-[2%] translate-y-[4%] -rotate-3", place: "h-[96%] w-[94%]" },
  { shape: "cloud", backing: "text-white", backingClass: "translate-y-[5%] rotate-2", place: "h-[92%] w-full translate-y-[8%]" },
  { shape: "egg", backing: "text-electric", backingClass: "translate-x-[3%] rotate-6", place: "h-full w-[82%]" },
  { shape: "wave", backing: "text-electric", backingClass: "translate-x-[2%] translate-y-[3%] -rotate-3", place: "h-[94%] w-[92%]" },
  { shape: "leaf", backing: "text-royal", backingClass: "translate-x-[3%] translate-y-[3%]", place: "h-[94%] w-[90%]" },
];

function Photo({
  item,
  frame,
  onOpen,
  className = "",
}: {
  item: GalleryItem;
  frame: (typeof frames)[number];
  onOpen: () => void;
  className?: string;
}) {
  const { lang, t } = useLang();
  const video = item.type === "video";
  const cover = video ? item.poster : item.src;
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${video ? t.gallery.play : t.gallery.open}: ${item.alt[lang]}`}
      className={`group relative grid size-full place-items-center rounded-[3rem] ${className}`}
    >
      {cover ? (
        <ShapedPhoto
          src={cover}
          alt={item.alt[lang]}
          shape={frame.shape}
          focus={item.focus}
          backing={frame.backing}
          backingClass={frame.backingClass}
          className={`transition duration-200 group-hover:scale-[1.03] ${frame.place}`}
        />
      ) : (
        <span className={`relative ${frame.place}`}>
          <Shape name={frame.shape} className="absolute inset-0 size-full text-royal" />
        </span>
      )}
      <span
        aria-hidden
        className={`outlined absolute right-[16%] bottom-[10%] grid size-10 place-items-center rounded-full bg-sun text-ink transition duration-200 ${
          video ? "" : "desk:opacity-0 desk:group-hover:opacity-100 desk:group-focus-visible:opacity-100"
        }`}
      >
        {video ? <Play className="size-5" /> : <ZoomIn className="size-5" />}
      </span>
    </button>
  );
}

export function Gallery() {
  const { t } = useLang();
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [page, setPage] = useState(0);
  const [slide, setSlide] = useState(0);
  const [opened, setOpened] = useState<number | null>(null);
  const track = useRef<HTMLUListElement>(null);

  const items = filter === "all" ? gallery : gallery.filter((i) => i.category === filter);
  const pages = Math.ceil(items.length / PER_PAGE);
  const visible = items.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  const choose = (next: GalleryCategory | "all") => {
    setFilter(next);
    setPage(0);
    setSlide(0);
    track.current?.scrollTo({ left: 0, behavior: "instant" });
  };

  const slideTo = (i: number) => {
    const el = track.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (el && child) el.scrollTo({ left: child.offsetLeft - (el.clientWidth - child.clientWidth) / 2 });
  };

  const arrow =
    "outlined grid size-12 place-items-center rounded-full bg-white text-royal transition duration-200 hover:bg-royal hover:text-white disabled:opacity-40";

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section bg-sky">
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        aria-hidden
        focusable="false"
        className="bg-scene pointer-events-none absolute inset-0 -z-10 size-full"
      >
        <path d="M-10 250C160 180 260 330 470 270S800 160 960 260S1300 380 1450 240V560C1300 660 1140 520 960 590S620 700 440 600S120 560 -10 640Z" fill="var(--color-electric)" />
      </svg>

      <div className="wrap">
        <div className="desk:flex desk:items-center desk:justify-between desk:gap-8">
          <div className="flex items-center gap-3">
            <h2 id="gallery-title" className="h2">
              {t.gallery.title}
            </h2>
            <Deco name="sun" drift className="w-10 desk:w-14" />
          </div>
          {usedCategories.length > 1 && (
            <div role="group" aria-label={t.gallery.filter} className="mt-3 flex flex-wrap gap-2 desk:mt-0">
              {(["all", ...usedCategories] as const).map((c, i) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={filter === c}
                  onClick={() => choose(c)}
                  className={`min-h-11 px-4 font-bold transition duration-200 desk:text-[1.05rem] ${
                    i % 2 ? "rounded-[1rem_1.6rem_1.1rem_1.5rem]" : "rounded-[1.6rem_1rem_1.5rem_1.1rem]"
                  } ${filter === c ? "bg-royal text-white" : "outlined bg-white text-ink hover:bg-mist"}`}
                >
                  {c === "all" ? t.gallery.all : t.gallery.categories[c]}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Десктоп: коллаж из пяти разных рамок и облако с управлением */}
        <div className="mt-5 hidden desk:block">
          <AnimatePresence mode="wait" initial={false}>
            <m.ul
              key={`${filter}-${page}`}
              className={`grid h-[31rem] grid-cols-3 gap-x-10 gap-y-5 ${
                visible.length > 3 ? "grid-rows-2" : "grid-rows-[1.35fr_1fr]"
              }`}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.15 }}
            >
              {visible.map((item, i) => (
                <li key={item.src} className="min-h-0">
                  <Photo item={item} frame={frames[i]} onOpen={() => setOpened(page * PER_PAGE + i)} />
                </li>
              ))}
              <li className={`relative row-start-2 grid place-items-center ${
                  visible.length > 3 ? "col-start-3" : "col-span-3"
                }`}>
                <div className="relative grid h-[12.5rem] w-[24rem] place-items-center">
                  <Shape name="cloud" className="absolute inset-0 size-full text-white" />
                  <div className="relative max-w-[17rem] pt-3 text-center">
                    {hasStock && <p className="text-[1rem] leading-snug font-semibold">{t.gallery.stock}</p>}
                    {pages > 1 && (
                      <div className="mt-2 flex items-center justify-center gap-3">
                        <button
                          type="button"
                          aria-label={t.gallery.prev}
                          onClick={() => setPage((page - 1 + pages) % pages)}
                          className={`${arrow} bg-mist!  hover:bg-royal!`}
                        >
                          <ChevronLeft className="size-6" aria-hidden />
                        </button>
                        <span className="font-display min-w-14 font-bold" aria-live="polite">
                          {page + 1} / {pages}
                        </span>
                        <button
                          type="button"
                          aria-label={t.gallery.next}
                          onClick={() => setPage((page + 1) % pages)}
                          className={`${arrow} bg-mist! hover:bg-royal!`}
                        >
                          <ChevronRight className="size-6" aria-hidden />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            </m.ul>
          </AnimatePresence>
        </div>

        {/* Телефон и планшет: лента со свайпом */}
        <div className="mt-4 desk:hidden">
          <ul
            ref={track}
            onScroll={(e) => {
              const el = e.currentTarget;
              const step = (el.scrollWidth - el.clientWidth) / Math.max(1, items.length - 1);
              if (step > 0) setSlide(Math.round(el.scrollLeft / step));
            }}
            className="no-scrollbar relative -mx-[1.15rem] flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain px-[11%] py-1"
          >
            {items.map((item, i) => (
              <li key={item.src} className="h-[clamp(13rem,42svh,21rem)] w-full shrink-0 snap-center">
                <Photo item={item} frame={frames[i % frames.length]} onOpen={() => setOpened(i)} />
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label={t.gallery.prev}
              disabled={slide === 0}
              onClick={() => slideTo(slide - 1)}
              className={arrow}
            >
              <ChevronLeft className="size-6" aria-hidden />
            </button>
            <span className="font-display min-w-16 text-center font-bold">
              {slide + 1} / {items.length}
            </span>
            <button
              type="button"
              aria-label={t.gallery.next}
              disabled={slide >= items.length - 1}
              onClick={() => slideTo(slide + 1)}
              className={arrow}
            >
              <ChevronRight className="size-6" aria-hidden />
            </button>
          </div>
          {hasStock && <p className="mx-auto mt-3 max-w-[24rem] text-center text-[0.95rem] font-semibold">{t.gallery.stock}</p>}
        </div>
      </div>

      {opened !== null && (
        <Lightbox items={items} index={opened} onIndex={setOpened} onClose={() => setOpened(null)} />
      )}
      <Divider kind="hills" className="text-mist" />
    </section>
  );
}
