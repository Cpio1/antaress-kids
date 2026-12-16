import Image from "next/image";
import type { CSSProperties } from "react";
import { asset } from "@/lib/asset";
import { shapeNames, shapes, type ShapeName } from "@/lib/shapes";

/** Определения clip-path. Подключаются один раз в layout. */
export function ShapeDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute" focusable="false">
      <defs>
        {shapeNames.map((name) => (
          <clipPath key={name} id={`shape-${name}`} clipPathUnits="objectBoundingBox">
            <path d={shapes[name]} />
          </clipPath>
        ))}
      </defs>
    </svg>
  );
}

export function Shape({
  name,
  className,
  style,
}: {
  name: ShapeName;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 1 1"
      preserveAspectRatio="none"
      aria-hidden
      focusable="false"
      className={`shape pointer-events-none ${className ?? ""}`}
      style={style}
    >
      <path d={shapes[name]} fill="currentColor" />
    </svg>
  );
}

/** Фотография в необычной рамке с цветной подложкой той же формы. */
export function ShapedPhoto({
  src,
  alt,
  shape,
  className = "",
  backing = "text-sky",
  backingClass = "translate-x-[4%] translate-y-[4%] rotate-3",
  focus,
  priority = false,
}: {
  src: string;
  alt: string;
  shape: ShapeName;
  className?: string;
  backing?: string;
  backingClass?: string;
  focus?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative ${className}`}>
      <Shape name={shape} className={`absolute inset-0 size-full ${backing} ${backingClass}`} />
      <div
        className="absolute inset-0 overflow-hidden bg-mist"
        style={{ clipPath: `url(#shape-${shape})` }}
      >
        <Image
          src={asset(src)}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 30vw, 80vw"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          draggable={false}
          className="object-cover"
          style={{ objectPosition: focus }}
        />
        <span aria-hidden className="img-fallback">
          {alt}
        </span>
      </div>
    </div>
  );
}

/** Объёмная декоративная фигурка (Fluent Emoji, прозрачный фон). */
export function Deco({
  name,
  className = "",
  drift = false,
  eager = false,
}: {
  name: string;
  className?: string;
  drift?: boolean;
  eager?: boolean;
}) {
  return (
    <Image
      src={asset(`/images/decor/${name}.webp`)}
      alt=""
      aria-hidden
      width={256}
      height={256}
      loading={eager ? "eager" : "lazy"}
      draggable={false}
      className={`pointer-events-none select-none ${drift ? "drift" : ""} ${className}`}
    />
  );
}
