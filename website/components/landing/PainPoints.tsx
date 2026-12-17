"use client";

import {
  Clock,
  HandCoins,
  Hourglass,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";

type Pain = {
  icon: LucideIcon;
  title_en: string;
  title_nl: string;
  body_en: string;
  body_nl: string;
};

const PAIN: Pain[] = [
  {
    icon: Users,
    title_en: "The Queue",
    title_nl: "De rij",
    body_en:
      "Large groups create long checkout queues and slow down service during your busiest peak hours.",
    body_nl:
      "Grote groepen veroorzaken lange wachtrijen en vertragen de service tijdens piekuren.",
  },
  {
    icon: Clock,
    title_en: "Wasted Time",
    title_nl: "Verspilde tijd",
    body_en:
      "Split payments require staff to manually juggle multiple guests, items, and payment methods.",
    body_nl:
      "Bij splitbetalingen jongleert personeel handmatig met gasten, items en betaalmethodes.",
  },
  {
    icon: Hourglass,
    title_en: "Occupied Tables",
    title_nl: "Bezette tafels",
    body_en:
      "Tables stay occupied much longer while guests discuss, calculate, and complete their payments.",
    body_nl: "Tafels blijven veel langer bezet terwijl gasten overleggen, rekenen en betalen.",
  },
  {
    icon: TrendingUp,
    title_en: "Lost Revenue",
    title_nl: "Verloren omzet",
    body_en:
      "Drinks, sauces, extras, and shared dishes are often forgotten or left unpaid in group bills.",
    body_nl:
      "Drankjes, sauzen, extra’s en gedeelde gerechten worden vaak vergeten of onbetaald gelaten.",
  },
  {
    icon: HandCoins,
    title_en: "Missed Tips",
    title_nl: "Gemiste fooien",
    body_en:
      "You miss additional tip opportunities when the whole table pays as one single bill.",
    body_nl: "Je mist extra fooi-kansen wanneer de hele tafel als één rekening betaalt.",
  },
];

export function PainPoints() {
  const { lang, t } = useLanguage();
  return (
    <section className="bg-[#073a2d] py-12 text-white md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="max-w-3xl">
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">{t("pain_title")}</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">{t("pain_sub")}</p>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {PAIN.map((p,i) => {
            const Icon=p.icon;
            return <article key={p.title_en} className={"flex items-start gap-4 rounded-2xl border border-white/20 bg-white/[.07] p-5 sm:p-6 "+(i===0?"sm:col-span-2 lg:row-span-2 lg:col-span-1 lg:flex-col lg:justify-between lg:p-8":"")}>
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#a5e8bd] text-[#073a2d]"><Icon size={23} strokeWidth={1.8} aria-hidden="true"/></span>
              <div><h3 className={(i===0?"text-xl lg:text-3xl":"text-lg")+" font-semibold"}>{lang==="NL"?p.title_nl:p.title_en}</h3>
                <p className="mt-2 text-base leading-relaxed text-white/85">{lang==="NL"?p.body_nl:p.body_en}</p></div>
            </article>
          })}
        </div>
      </div>
    </section>
  );
}
