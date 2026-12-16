"use client";

import { CalendarDays, MapPin, Navigation, Phone, type LucideIcon } from "lucide-react";
import { WhatsAppButton, buttonStyles } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { Deco, Shape } from "@/components/ui/Shapes";
import { InstagramIcon } from "@/components/ui/icons";
import { site } from "@/config/site";
import { asset } from "@/lib/asset";
import { useLang } from "@/lib/prefs";
import type { ShapeName } from "@/lib/shapes";

function Row({
  icon: Icon,
  shape,
  tone,
  label,
  children,
}: {
  icon: LucideIcon;
  shape: ShapeName;
  tone: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 desk:gap-5">
      <span className="relative grid size-13 shrink-0 place-items-center text-ink desk:size-[4.6rem]">
        <Shape name={shape} className={`absolute inset-0 size-full ${tone}`} />
        <Icon className="relative size-6 desk:size-8" aria-hidden />
      </span>
      <div>
        <dt className="text-[0.95rem] desk:text-[1.05rem]">{label}</dt>
        <dd className="font-display text-[1.1rem] leading-tight font-bold desk:text-[1.6rem]">{children}</dd>
      </div>
    </div>
  );
}

/**
 * Карта 2GIS появится здесь, когда в config/site.ts заполнят map.embedUrl.
 * До этого показан рисунок улицы без метки, чтобы не вводить родителей в заблуждение.
 */
function MapCloud() {
  const { t } = useLang();
  const { embedUrl, routeUrl } = site.map;

  if (embedUrl) {
    return (
      <div className="w-full">
        <div className="relative h-[16rem] desk:h-[27rem]">
          <Shape name="bean" className="absolute inset-0 size-full rotate-2 text-electric" />
          <iframe
            src={embedUrl}
            title={t.contacts.mapFrame}
            loading="lazy"
            className="absolute inset-0 size-full rounded-[4rem_7rem_4rem_6rem] border-0 bg-white"
          />
        </div>
        {routeUrl && (
          <a
            href={routeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonStyles.white} mt-4`}
          >
            <Navigation className="size-5" aria-hidden /> {t.contacts.route}
            <span className="sr-only"> ({t.common.newTab})</span>
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="relative mx-auto h-[15.5rem] w-full max-w-[25rem] text-ink md:h-[20rem] md:max-w-[33rem] desk:h-[30rem] desk:max-w-none">
      <Shape name="cloud" className="absolute inset-0 size-full translate-x-[1.5%] translate-y-[2.5%] text-electric" />
      <div className="absolute inset-0 bg-mist" style={{ clipPath: "url(#shape-cloud)" }}>
        <svg
          viewBox="0 0 600 420"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden
          focusable="false"
          className="bg-scene absolute inset-0 size-full"
        >
          <path d="M-10 290C90 230 180 270 290 250S500 220 610 270V430H-10Z" fill="var(--color-sky)" />
          <path d="M-10 350C120 300 240 350 350 320S520 300 610 330V430H-10Z" fill="var(--color-electric)" />
          <path d="M60 430C150 350 260 385 330 340S360 280 420 262" fill="none" stroke="#fff" strokeWidth="26" strokeLinecap="round" />
          <path d="M60 430C150 350 260 385 330 340S360 280 420 262" fill="none" stroke="var(--color-royal)" strokeWidth="3" strokeDasharray="10 12" />
        </svg>
      </div>
      <Deco name="house" className="absolute right-[13%] bottom-[24%] w-[23%] desk:bottom-[27%] desk:w-[25%]" />
      <Deco name="sun" drift className="absolute top-[14%] right-[21%] w-[11%]" />
      <div className="absolute top-[25%] left-[19%] max-w-[45%] desk:top-[24%] desk:left-[20%] desk:max-w-[42%]">
        <h3 className="text-[1.1rem] font-black text-royal desk:text-[1.9rem]">{t.contacts.mapTitle}</h3>
        <p className="mt-1.5 font-semibold desk:mt-3 desk:text-[1.2rem]">{t.contacts.mapText}</p>
      </div>
    </div>
  );
}

export function Contacts() {
  const { t } = useLang();

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="section bg-royal pb-0! text-white">
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        aria-hidden
        focusable="false"
        className="bg-scene pointer-events-none absolute inset-0 -z-10 size-full"
      >
        <path d="M1450 20C1300 30 1240 130 1100 110S860 120 820 260S900 480 830 600S900 800 980 810H1450Z" fill="var(--royal-deep)" />
        <path d="M-10 620C90 560 200 640 340 620S560 680 620 810H-10Z" fill="var(--royal-deep)" />
      </svg>

      <div className="wrap grid flex-1 items-center gap-6 desk:grid-cols-[1fr_1.05fr] desk:gap-16">
        <Reveal from="left">
          <h2 id="contacts-title" className="h2">
            {t.contacts.title}
          </h2>
          <p className="font-display mt-1.5 text-[1.05rem] font-bold text-sky desk:mt-3 desk:text-[1.45rem]">
            {t.contacts.lead}
          </p>
          <p className="mt-1.5 desk:mt-3 desk:text-[1.2rem]">{t.contacts.text}</p>

          <dl className="mt-4 grid gap-3 desk:mt-7 desk:gap-5">
            <Row icon={MapPin} shape="drop" tone="text-sky" label={t.contacts.addressLabel}>
              {t.contacts.address}
            </Row>
            <Row icon={Phone} shape="flower" tone="text-electric" label={t.contacts.phoneLabel}>
              <a href={site.phone.href} className="whitespace-nowrap hover:underline">
                {site.phone.display}
              </a>
            </Row>
            <Row icon={CalendarDays} shape="blob" tone="text-white" label={t.contacts.daysLabel}>
              {t.contacts.days}
            </Row>
          </dl>

          <div className="mt-5 grid grid-cols-[1.3fr_1fr] gap-2.5 *:px-3! desk:mt-8 desk:flex desk:flex-wrap desk:gap-3 desk:*:px-5!">
            <WhatsAppButton />
            <a href={site.phone.href} className={buttonStyles.ghost}>
              <Phone className="size-5 shrink-0" aria-hidden />
              {t.common.call}
            </a>
            {site.instagramUrl && (
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles.ghost}
              >
                <InstagramIcon className="size-5 shrink-0" />
                {t.contacts.instagram}
                <span className="sr-only"> ({t.common.newTab})</span>
              </a>
            )}
          </div>
        </Reveal>

        <Reveal from="right">
          <MapCloud />
        </Reveal>
      </div>

      <footer className="wrap mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 pt-2 pr-20! pb-[max(1rem,env(safe-area-inset-bottom))] text-[0.95rem]">
        <span className="font-display font-bold">{site.name}</span>
        <a href={asset("/credits.txt")} target="_blank" rel="noopener noreferrer" className="py-2 underline underline-offset-4">
          {t.contacts.credits}
          <span className="sr-only"> ({t.common.newTab})</span>
        </a>
      </footer>
    </section>
  );
}
