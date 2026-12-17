"use client";

import { ArrowRight, CheckCircle2, Clock3, HandCoins, ListChecks, Users } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { useWaitlist } from "./WaitlistContext";

type Benefit = {
  stat: string;
  title_en: string;
  title_nl: string;
  body_en: string;
  body_nl: string;
};

const BENEFITS: Benefit[] = [
  {
    stat: "01",
    title_en: "Simpler checkout",
    title_nl: "Eenvoudiger afrekenen",
    body_en:
      "Designed to reduce time spent settling group bills.",
    body_nl:
      "Ontworpen om de afrekening van groepen te versnellen.",
  },
  {
    stat: "02",
    title_en: "Less manual work",
    title_nl: "Minder handmatig werk",
    body_en: "Guests can select items instead of asking staff to calculate every share.",
    body_nl:
      "Gasten kunnen zelf items kiezen in plaats van personeel te laten rekenen.",
  },
  {
    stat: "03",
    title_en: "Optional tips",
    title_nl: "Optionele fooien",
    body_en:
      "Guests can choose whether to add a tip to their own share.",
    body_nl: "Gasten kunnen zelf kiezen of ze fooi toevoegen.",
  },
  {
    stat: "04",
    title_en: "Track remaining items",
    title_nl: "Openstaande items volgen",
    body_en: "See which items remain unpaid before the table closes.",
    body_nl: "Bekijk welke items nog niet betaald zijn voordat de tafel sluit.",
  },
  {
    stat: "05",
    title_en: "A Better Experience",
    title_nl: "Een betere ervaring",
    body_en: "Provide a premium, stress-free checkout experience for large groups.",
    body_nl: "Bied een premium, stressvrije afrekenervaring voor grote groepen.",
  },
];

const benefitIcons = [Clock3, Users, HandCoins, ListChecks, CheckCircle2];
export function Benefits() {
  const { lang,t }=useLanguage();
  const { open }=useWaitlist();
  return <section id="benefits" className="py-12 md:py-20">
    <div className="mx-auto max-w-7xl px-5 sm:px-6">
      <div className="max-w-3xl"><h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">{t("benefits_title")}</h2><p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{t("benefits_sub")}</p></div>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:gap-4">
        {BENEFITS.map((b,i)=>{const Icon=benefitIcons[i];return <article key={b.title_en} className={"flex items-start gap-4 rounded-2xl border border-border p-5 sm:p-6 "+(i===4?"bg-accent sm:col-span-2 sm:items-center":"bg-card")}>
          <div className={"inline-flex size-12 shrink-0 items-center justify-center rounded-xl "+(i===4?"bg-primary text-primary-foreground":"bg-accent text-accent-foreground")}><Icon size={23} strokeWidth={1.8} aria-hidden="true"/></div>
          <div><h3 className="text-lg font-semibold sm:text-xl">{lang==="NL"?b.title_nl:b.title_en}</h3><p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">{lang==="NL"?b.body_nl:b.body_en}</p></div>
        </article>})}
      </div>
      <div className="mt-8 flex flex-col items-start gap-3"><button onClick={open} className="btn-premium inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-base font-semibold">{t("benefits_cta")}<ArrowRight size={18} aria-hidden="true"/></button><p className="text-sm leading-relaxed text-muted-foreground">{t("benefits_note")}</p></div>
    </div>
  </section>;
}
