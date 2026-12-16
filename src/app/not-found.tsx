"use client";

import Link from "next/link";
import { buttonStyles } from "@/components/ui/Buttons";
import { Deco } from "@/components/ui/Shapes";
import { useLang } from "@/lib/prefs";

export default function NotFound() {
  const { t } = useLang();
  return (
    <main className="grid min-h-svh place-content-center justify-items-center gap-4 bg-royal p-6 text-center text-white">
      <Deco name="telescope" className="size-32" eager />
      <h1 className="text-3xl font-extrabold">{t.notFound.title}</h1>
      <p>{t.notFound.text}</p>
      <Link href="/" className={buttonStyles.sun}>
        {t.notFound.back}
      </Link>
    </main>
  );
}
