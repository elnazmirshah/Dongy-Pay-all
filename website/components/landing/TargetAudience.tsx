"use client";

import { Building2, Coffee, Plane, Utensils, type LucideIcon } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { FeatureCard } from "./FeatureCard";

type Audience = {
  icon: LucideIcon;
  title_en: string;
  title_nl: string;
  body_en: string;
  body_nl: string;
};

const AUDIENCE: Audience[] = [
  {
    icon: Utensils,
    title_en: "Casual Dining",
    title_nl: "Casual Dining",
    body_en:
      "Perfect for restaurants with frequent group tables, shared dishes, and heavy split-payment requests.",
    body_nl:
      "Perfect voor restaurants met veel groepstafels, gedeelde gerechten en veel splitbetalingen.",
  },
  {
    icon: Coffee,
    title_en: "Cafés & Bars",
    title_nl: "Cafés & Bars",
    body_en:
      "Ideal for high-volume venues where guests often order drinks, extras, and shared items separately.",
    body_nl:
      "Ideaal voor drukke zaken waar gasten vaak drankjes, extra’s en gedeelde items apart bestellen.",
  },
  {
    icon: Plane,
    title_en: "Tourist-Heavy Restaurants",
    title_nl: "Toeristenrestaurants",
    body_en:
      "Essential for venues serving international guests who may not use Dutch reimbursement tools like Tikkie.",
    body_nl: "Essentieel voor zaken met internationale gasten die geen tools als Tikkie gebruiken.",
  },
  {
    icon: Building2,
    title_en: "Restaurant Groups",
    title_nl: "Restaurantketens",
    body_en:
      "Designed for multi-location operators looking for faster checkout, better payment data, and scalable operations.",
    body_nl:
      "Ontworpen voor operators met meerdere locaties die snellere afrekening en betere data willen.",
  },
];

export function TargetAudience() {
  const { lang, t } = useLanguage();

  const renderCard = (a: Audience, delay: number) => {
    const Icon = a.icon;
    return (
      <FeatureCard
        delay={delay}
        topAccent
        className="h-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
        header={
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <Icon size={22} strokeWidth={1.6} />
          </div>
        }
        title={lang === "NL" ? a.title_nl : a.title_en}
        body={lang === "NL" ? a.body_nl : a.body_en}
      />
    );
  };

  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="w-full text-center text-balance text-3xl font-semibold tracking-tight text-gradient md:text-5xl">
            {t("audience_title")}
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-6 lg:grid-cols-4">
          {AUDIENCE.map((a, i) => (
            <div key={a.title_en} className="h-full min-w-0">{renderCard(a, i * 0.09)}</div>
          ))}
        </div>


      </div>
    </section>
  );
}
