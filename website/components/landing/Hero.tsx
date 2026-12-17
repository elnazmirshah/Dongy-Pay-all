"use client";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { useWaitlist } from "./WaitlistContext";

export function Hero() {
  const { lang, t } = useLanguage();
  const { open } = useWaitlist();
  const nl = lang === "NL";
  return (
    <section id="top" className="relative -mt-16 flex min-h-[480px] items-center overflow-hidden bg-[#082c22] text-white lg:-mt-20 lg:min-h-[590px]">
      <div aria-hidden="true" className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "linear-gradient(110deg, rgba(4,21,13,.91), rgba(6,30,20,.75), rgba(0,0,0,.48)), url('/hero-slide-1.jpg')"}} />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-28 sm:px-8 lg:py-32">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-medium"><Sparkles size={14} aria-hidden="true" />{t("hero_suffix")}</span>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">{nl ? "Splits de rekening vóór betaling." : "Split the bill before payment."}</h1>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/90 sm:text-xl">{nl ? "Laat gasten hun eigen deel kiezen en betalen. Minder handmatig rekenwerk voor je team." : "Let guests choose and pay their own share. Less manual work for your restaurant team."}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={open} className="btn-premium inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold">{t("nav_cta")}<ArrowRight size={17} aria-hidden="true" /></button>
            <a href="/demo" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 bg-white px-5 text-sm font-semibold text-[#082c22] transition-colors hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><PlayCircle size={18} aria-hidden="true" />{nl ? "Probeer de demo" : "Try Demo"}<ArrowRight size={16} aria-hidden="true" /></a>
            <a href="#how" className="inline-flex min-h-12 items-center rounded-full border border-white/40 bg-white/10 px-5 text-sm font-semibold hover:bg-white/20">{t("hero_secondary")}</a>
          </div>
          <p className="mt-4 text-sm text-white/80">{nl ? "Pilotprogramma · Nog niet algemeen beschikbaar" : "Pilot programme · Not yet generally available"}</p>
        </div>
      </div>
    </section>
  );
}
