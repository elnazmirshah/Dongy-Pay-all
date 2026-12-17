"use client";
import { ArrowRight, QrCode } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { useWaitlist } from "./WaitlistContext";
import { PhoneScreenshot } from "./HowItWorksMedia";

export function Hero() {
  const { lang, t } = useLanguage();
  const { open } = useWaitlist();
  const nl = lang === "NL";
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#073a2d] text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-center" style={{backgroundImage:"linear-gradient(100deg, rgba(5,38,28,.97) 0%, rgba(5,38,28,.86) 42%, rgba(5,38,28,.39) 100%), url('/hero-slide-1.jpg')"}} />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-16 lg:py-20">
        <div className="min-w-0 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-2 text-sm font-medium"><QrCode size={16} aria-hidden="true" />{t("hero_suffix")}</span>
          <h1 className="mt-5 text-balance text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[1.07] tracking-tight">{nl ? "Splits de rekening vóór betaling." : "Split the bill before payment."}</h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-white/90 sm:text-xl">{nl ? "Laat gasten hun eigen deel kiezen en betalen. Minder handmatig rekenwerk voor je team." : "Let guests choose and pay their own share. Less manual work for your restaurant team."}</p>
          <div className="mt-7 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap">
            <button onClick={open} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#a5e8bd] px-6 text-base font-semibold text-[#073a2d] hover:bg-[#c1f3d0]">{t("nav_cta")}<ArrowRight size={18} aria-hidden="true" /></button>
            <a href="#how" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/60 px-5 text-base font-semibold text-white hover:bg-white/10">{t("hero_secondary")}</a>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/85">{nl ? "Pilotprogramma · Nog niet algemeen beschikbaar" : "Pilot programme · Not yet generally available"}</p>
        </div>
        <div className="relative mx-auto flex w-full max-w-[410px] flex-col items-center gap-3 rounded-[2rem] border border-white/20 bg-white/10 px-5 py-5 sm:py-7 lg:px-8">
          <PhoneScreenshot file="view-bill.webp" width={709} height={1462} alt="Dongy demo: live bill for table 5" hero />
          <span className="text-center text-xs font-medium text-white/90">{nl ? "Voorbeeld van de demo · Engels" : "Preview of the demo app"}</span>
        </div>
      </div>
    </section>
  );
}
