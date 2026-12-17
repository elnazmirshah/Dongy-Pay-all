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
import { FeatureCard } from "./FeatureCard";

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

const GRID_BG =
  "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)";

export function PainPoints() {
  const { lang, t } = useLanguage();

  const renderCard = (p: Pain, delay: number) => {
    const Icon = p.icon;
    return (
      <div
        className="h-full"
        style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 16,
          backdropFilter: "blur(12px)",
          overflow: "hidden",
        }}
      >
        <FeatureCard
          delay={delay}
          topAccent
          className="h-full"
          titleClassName="text-white"
          bodyClassName="text-white/70"
          header={
            <div
              className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <Icon size={22} strokeWidth={1.6} style={{ color: "#ffffff" }} />
            </div>
          }
          title={lang === "NL" ? p.title_nl : p.title_en}
          body={lang === "NL" ? p.body_nl : p.body_en}
        />
      </div>
    );
  };

  return (
    <section className="relative overflow-hidden py-14 md:py-20" style={{ background: "#061E14" }}>
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ backgroundImage: GRID_BG, backgroundSize: "56px 56px" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          left: -128,
          top: 40,
          width: 400,
          height: 400,
          opacity: 0.4,
          borderRadius: 9999,
          filter: "blur(80px)",
          background: "color-mix(in oklab, var(--primary-glow) 60%, transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          right: -128,
          bottom: 40,
          width: 400,
          height: 400,
          opacity: 0.3,
          borderRadius: 9999,
          filter: "blur(80px)",
          background: "color-mix(in oklab, var(--primary-glow) 60%, transparent)",
        }}
      />

      <div className="relative z-[2] mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            className="w-full text-center text-balance text-3xl font-semibold tracking-tight md:text-5xl"
            style={{ color: "#ffffff" }}
          >
            {t("pain_title")}
          </h2>
          <p
            className="mx-auto mt-4 text-pretty text-base md:text-lg"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            {t("pain_sub")}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4 md:gap-5">
          {PAIN.map((p, i) => (
            <div
              key={p.title_en}
              className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]"
            >
              {renderCard(p, i * 0.08)}
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}
