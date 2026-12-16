"use client";

import { Contrast, ImageIcon, RotateCcw, Sparkles, Type, X } from "lucide-react";
import type { ReactNode } from "react";
import { useA11y, useLang } from "@/lib/prefs";
import type { A11y } from "@/lib/prefs-shared";

function Choice({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 flex-1 rounded-[1rem_0.7rem_1rem_0.8rem] border-2 border-royal px-2 py-1.5 leading-tight font-semibold transition duration-200 ${
        active ? "bg-royal text-white" : "bg-white text-ink hover:bg-mist"
      }`}
    >
      {children}
    </button>
  );
}

function Toggle({
  checked,
  onChange,
  icon,
  children,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
      {icon}
      <span className="flex-1">{children}</span>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-6 accent-royal"
      />
    </label>
  );
}

export function AccessibilityPanel({ onClose }: { onClose: () => void }) {
  const { t } = useLang();
  const { a11y, setA11y, reset } = useA11y();
  const contrasts: A11y["contrast"][] = ["normal", "high", "mono"];

  return (
    <div
      id="a11y-panel"
      role="region"
      aria-label={t.a11y.title}
      className="absolute top-full right-0 max-h-[calc(100dvh-var(--header))] w-full max-w-[27rem] overflow-y-auto overscroll-contain rounded-b-[2rem_3rem] border-2 border-t-0 border-royal bg-white p-5 text-ink desk:right-6"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-display text-lg font-bold">{t.a11y.title}</p>
        <button
          type="button"
          aria-label={t.a11y.close}
          onClick={onClose}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-royal"
        >
          <X className="size-5" aria-hidden />
        </button>
      </div>

      <div role="group" aria-label={t.a11y.size} className="mt-3">
        <p className="flex items-center gap-2 font-semibold">
          <Type className="size-5 text-royal" aria-hidden /> {t.a11y.size}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {t.a11y.sizes.map((label, i) => (
            <Choice
              key={label}
              active={a11y.size === i}
              onClick={() => setA11y({ size: i as A11y["size"] })}
            >
              {label}
            </Choice>
          ))}
        </div>
      </div>

      <div role="group" aria-label={t.a11y.contrast} className="mt-4">
        <p className="flex items-center gap-2 font-semibold">
          <Contrast className="size-5 text-royal" aria-hidden /> {t.a11y.contrast}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {contrasts.map((c) => (
            <Choice key={c} active={a11y.contrast === c} onClick={() => setA11y({ contrast: c })}>
              {t.a11y.contrasts[c]}
            </Choice>
          ))}
        </div>
      </div>

      <div className="mt-3">
        <Toggle
          checked={a11y.images}
          onChange={(images) => setA11y({ images })}
          icon={<ImageIcon className="size-5 text-royal" aria-hidden />}
        >
          {t.a11y.images}
        </Toggle>
        <Toggle
          checked={a11y.motion}
          onChange={(motion) => setA11y({ motion })}
          icon={<Sparkles className="size-5 text-royal" aria-hidden />}
        >
          {t.a11y.motion}
        </Toggle>
      </div>

      <div className="mt-3 grid gap-2">
        <button
          type="button"
          onClick={reset}
          className="flex min-h-11 items-center justify-center gap-2 rounded-[1rem_1.5rem_1rem_1.4rem] bg-mist px-3 py-2 font-semibold"
        >
          <RotateCcw className="size-5 shrink-0" aria-hidden /> {t.a11y.reset}
        </button>
        <button
          type="button"
          onClick={() => {
            reset();
            onClose();
          }}
          className="min-h-11 rounded-[1.5rem_1rem_1.4rem_1rem] bg-royal px-3 py-2 font-semibold text-white"
        >
          {t.a11y.back}
        </button>
      </div>
    </div>
  );
}
