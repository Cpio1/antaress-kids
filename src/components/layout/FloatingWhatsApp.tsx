"use client";

import { whatsappLink } from "@/config/site";
import { useLang } from "@/lib/prefs";
import { WhatsAppIcon } from "@/components/ui/icons";

export function FloatingWhatsApp() {
  const { lang, t } = useLang();
  return (
    <a
      href={whatsappLink(lang)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.common.whatsapp} (${t.common.newTab})`}
      className="outlined fixed right-[max(0.6rem,env(safe-area-inset-right))] bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 grid size-13 place-items-center rounded-[50%_50%_35%_50%] bg-[#12813f] text-white ring-3 ring-white transition duration-200 hover:scale-105 desk:right-3 desk:bottom-5"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
