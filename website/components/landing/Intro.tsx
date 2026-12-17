"use client";

import { QrCode, SplitSquareHorizontal, Wallet } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const PILLS = [
  { icon: QrCode, key: "intro_pill_1" },
  { icon: SplitSquareHorizontal, key: "intro_pill_2" },
  { icon: Wallet, key: "intro_pill_3" },
] as const;


export function Intro() {
  const { t } = useLanguage();
  return (
    <section id="about" className="py-14 md:py-20">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <h2


          className="w-full text-center text-balance text-3xl font-semibold tracking-tight text-gradient md:text-5xl"
        >
          {t("intro_title")}
        </h2>
        <p


          className="mx-auto mt-6 max-w-3xl text-pretty text-base text-muted-foreground md:text-lg"
        >
          {t("intro_body")}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {PILLS.map((p) => {
            const Icon = p.icon;
            return (
              <span
                key={p.key}


                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Icon size={14} strokeWidth={1.8} />
                </span>
                {t(p.key)}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
