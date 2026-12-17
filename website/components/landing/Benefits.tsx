"use client";

import { ArrowRight } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { useWaitlist } from "./WaitlistContext";
import { FeatureCard } from "./FeatureCard";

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

export function Benefits() {
  const { lang, t } = useLanguage();
  const { open } = useWaitlist();

  const renderCard = (b: Benefit, delay: number) => (
    <FeatureCard
      delay={delay}
      className="glass-card h-full rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
      header={
        <div className="mb-3 text-2xl font-bold text-primary tabular-nums">
          {b.stat}
        </div>
      }
      title={lang === "NL" ? b.title_nl : b.title_en}
      body={lang === "NL" ? b.body_nl : b.body_en}
    />
  );

  return (
    <section id="benefits" className="relative overflow-hidden py-14 md:py-20">
      <div
        aria-hidden="true"
        className="radial-blur"
        style={{
          left: "50%",
          top: 40,
          transform: "translateX(-50%)",
          width: 600,
          height: 400,
          opacity: 0.18,
          background: "var(--primary-glow)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="w-full text-center text-balance text-3xl font-semibold tracking-tight text-gradient md:text-5xl">
            {t("benefits_title")}
          </h2>
          <p className="mx-auto mt-4 text-pretty text-base text-muted-foreground md:text-lg">
            {t("benefits_sub")}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4 sm:gap-6">
          {BENEFITS.map((b, i) => (
            <div
              key={b.title_en}
              className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              {renderCard(b, i * 0.09)}
            </div>
          ))}
        </div>



        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <button
            onClick={open}
            className="btn-premium inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            {t("benefits_cta")}
            <ArrowRight size={16} strokeWidth={2} />
          </button>
          <p className="text-sm text-muted-foreground">{t("benefits_note")}</p>
        </div>
      </div>
    </section>
  );
}
