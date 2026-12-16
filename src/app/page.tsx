import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Clubs } from "@/components/sections/Clubs";
import { Contacts } from "@/components/sections/Contacts";
import { Documents } from "@/components/sections/Documents";
import { Gallery } from "@/components/sections/Gallery";
import { Groups } from "@/components/sections/Groups";
import { Hero } from "@/components/sections/Hero";
import { Parents } from "@/components/sections/Parents";

export default function Page() {
  return (
    <>
      <Header />
      <main id="main" className="pt-[var(--header)]">
        <Hero />
        <About />
        <Groups />
        <Clubs />
        <Gallery />
        <Parents />
        <Documents />
        <Contacts />
      </main>
      <FloatingWhatsApp />
    </>
  );
}
