"use client";

import { ArrowRight } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { useWaitlist } from "./WaitlistContext";
import { BillScreenshot, PaymentScreenshot, QRStand, SelectionScreenshot } from "./HowItWorksMedia";
import { FeatureCard } from "./FeatureCard";

type Step = {
  n: string;
  Mock: () => React.JSX.Element;
  title_en: string;
  title_nl: string;
  body_en: string;
  body_nl: string;
};

const STEPS: Step[] = [
  {
    n: "01",
    Mock: QRStand,
    title_en: "Scan",
    title_nl: "Scan",
    body_en: "Guests scan the QR code on their table.",
    body_nl: "Gasten scannen de QR-code op hun tafel.",
  },
  {
    n: "02",
    Mock: BillScreenshot,
    title_en: "View the Bill",
    title_nl: "Bekijk de rekening",
    body_en: "The live restaurant bill opens directly on each guest's phone.",
    body_nl: "De live rekening opent direct op de telefoon van elke gast.",
  },
  {
    n: "03",
    Mock: SelectionScreenshot,
    title_en: "Select & Tip",
    title_nl: "Kies & Fooi",
    body_en:
      "Each guest selects their own items, shared items, adds a tip, and chooses their payment method.",
    body_nl: "Elke gast kiest eigen en gedeelde items, geeft fooi en kiest de betaalmethode.",
  },
  {
    n: "04",
    Mock: PaymentScreenshot,
    title_en: "Pay Directly",
    title_nl: "Direct betalen",
    body_en:
      "Each payment goes directly to your restaurant, and the balance updates in real-time. Once the full bill is paid, the table is automatically closed.",
    body_nl:
      "Elke betaling gaat direct naar jouw restaurant en het saldo werkt in realtime bij. Zodra de rekening volledig is betaald, wordt de tafel automatisch gesloten.",
  },
];

export function HowItWorks() {
  const { lang, t } = useLanguage();
  const { open } = useWaitlist();
  const stepLabel = t("how_step");

  const renderCard = (s: Step, delay: number) => {
    const Mock = s.Mock;
    return (
      <FeatureCard
        layout="media"
        delay={delay}
        media={<Mock />}
        badge={
          <span className="absolute left-3 top-3 z-[1] rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold tracking-wide text-primary">
            {stepLabel} {s.n}
          </span>
        }
        title={lang === "NL" ? s.title_nl : s.title_en}
        body={lang === "NL" ? s.body_nl : s.body_en}
      />
    );
  };

  return (
    <section
      id="how"
      className="border-y border-border/60 bg-secondary/60 py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-gradient md:text-5xl">
            {t("how_title")}
          </h2>
        </div>

        <div className="mt-8 grid items-stretch gap-4 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s.n} className="h-full min-w-0">{renderCard(s, i * 0.1)}</div>
          ))}
        </div>



        <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">{lang === "NL" ? "Voorbeeldschermen in het Engels uit verschillende demosessies. De QR-code is ter illustratie." : "Illustrative screenshots from separate demo sessions. The QR code is for illustration."}</p>
        <div className="mt-8 flex flex-col items-center gap-3">
          <button
            onClick={open}
            className="btn-premium inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            {t("cta_btn")}
            <ArrowRight size={16} strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}
