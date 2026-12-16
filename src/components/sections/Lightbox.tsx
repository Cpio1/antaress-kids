"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent } from "react";
import type { GalleryItem } from "@/config/gallery";
import { asset } from "@/lib/asset";
import { useLang } from "@/lib/prefs";

const SWIPE = 45;

/** Полноэкранный просмотр. Нативный <dialog> сам удерживает фокус и закрывается по Escape. */
export function Lightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: GalleryItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const { lang, t } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const item = items[index];

  useEffect(() => {
    const el = dialog.current;
    const root = document.documentElement;
    const scrollbar = window.innerWidth - root.clientWidth;
    el?.showModal();
    document.body.style.overflow = "hidden";
    root.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      document.body.style.overflow = "";
      root.style.overflow = "";
      document.body.style.paddingRight = "";
      el?.close();
    };
  }, []);

  const go = (step: number) => onIndex((index + step + items.length) % items.length);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.target instanceof HTMLVideoElement) return;
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  const arrow =
    "outlined grid size-12 shrink-0 place-items-center rounded-full bg-white text-royal transition duration-200 hover:bg-sun hover:text-ink";

  return (
    <dialog
      ref={dialog}
      aria-label={t.gallery.viewer}
      onClose={onClose}
      onKeyDown={onKeyDown}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-royal p-0 text-white backdrop:bg-royal"
    >
      <div className="flex h-full flex-col gap-3 px-[max(0.75rem,env(safe-area-inset-left))] pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-between gap-4">
          <p className="font-display font-bold" aria-live="polite">
            {index + 1} / {items.length}
          </p>
          <button type="button" onClick={onClose} aria-label={t.gallery.close} className={arrow}>
            <X className="size-6" aria-hidden />
          </button>
        </div>

        <div
          className="relative min-h-0 flex-1 touch-pan-y"
          onTouchStart={(e) => {
            touch.current =
              e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
          }}
          onTouchEnd={(e) => {
            if (!touch.current) return;
            const dx = e.changedTouches[0].clientX - touch.current.x;
            const dy = e.changedTouches[0].clientY - touch.current.y;
            touch.current = null;
            if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
          }}
        >
          {item.type === "video" ? (
            <video
              key={item.src}
              src={asset(item.src)}
              poster={item.poster && asset(item.poster)}
              controls
              playsInline
              preload="metadata"
              aria-label={item.alt[lang]}
              className="absolute inset-0 m-auto max-h-full max-w-full rounded-[2rem_1rem]"
            />
          ) : (
            <Image
              key={item.src}
              src={asset(item.src)}
              alt={item.alt[lang]}
              fill
              loading="eager"
              draggable={false}
              className="lightbox-photo object-contain"
            />
          )}
        </div>

        <div className="flex items-center justify-between gap-3">
          <button type="button" onClick={() => go(-1)} aria-label={t.gallery.prev} className={arrow}>
            <ChevronLeft className="size-6" aria-hidden />
          </button>
          <p className="text-center">
            <span className="font-semibold">{item.alt[lang]}</span>
            {item.stock && <span className="block text-sm">{t.gallery.stockShort}</span>}
          </p>
          <button type="button" onClick={() => go(1)} aria-label={t.gallery.next} className={arrow}>
            <ChevronRight className="size-6" aria-hidden />
          </button>
        </div>
      </div>
    </dialog>
  );
}
