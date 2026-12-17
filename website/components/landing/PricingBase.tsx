"use client";

import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { BASE_PRICE } from "@/lib/pricing";
import { useLanguage } from "./LanguageContext";
import { useWaitlist } from "./WaitlistContext";

// Direction A "Quiet Anchor": the base price is the single visual anchor.
// One centered glass-card carries BOTH DongyPay charges — the monthly platform
// fee (big gradient number) and the flat per-transaction fee (accent pill).
// Card fees live on /pricing/card-fees, linked below the anchor.

export function PricingBase() {
  const { t, lang } = useLanguage();
  const { open } = useWaitlist();

  return (
    <section className="relative overflow-hidden py-14 md:py-20">
      <div
        aria-hidden="true"
        className="radial-blur"
        style={{
          top: -140,
          left: "50%",
          transform: "translateX(-50%)",
          width: 520,
          height: 520,
          opacity: 0.35,
          background: "var(--primary-glow)",
        }}
      />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent-foreground">
          <Sparkles size={14} strokeWidth={1.8} />
          <span>{t("price_eyebrow")}</span>
        </div>

        <h1 className="text-gradient-emerald mt-6 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          {t("price_title")}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-base text-muted-foreground md:text-lg">
          {t("price_lead")}
        </p>

        <div
          className="glass-card mx-auto mt-11 max-w-md rounded-2xl p-5 sm:p-8"
        >
          <div className="text-gradient-emerald text-6xl font-bold leading-none tracking-tight tabular-nums md:text-7xl">
            {BASE_PRICE.monthly}
          </div>
          <div className="mt-2 text-base font-medium text-muted-foreground">
            {t("price_monthly_suffix")}
          </div>
          <div className="mt-4 inline-block rounded-full bg-accent px-4 py-2 text-sm font-semibold tabular-nums text-accent-foreground">
            + {BASE_PRICE.perTransaction} {t("price_per_tx")}
          </div>

          <p className="mt-3 text-xs text-muted-foreground">{lang === "NL" ? "Indicatief tarief voor de geplande dienst." : "Indicative pricing for the planned service."}</p>
          <ul className="mx-auto mt-7 grid max-w-xs gap-3 text-left">
            {BASE_PRICE.includeKeys.map((key) => (
              <li key={key} className="flex items-start gap-2.5 text-sm">
                <Check size={17} strokeWidth={2.4} className="mt-0.5 flex-none text-primary" />
                <span>{t(key)}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/pricing/card-fees"
            className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
          >
            {t("price_fees_link")}
            <ArrowRight size={15} strokeWidth={2} />
          </Link>

          <p className="mx-auto mt-4 max-w-xs text-pretty text-xs text-muted-foreground">
            {t("price_fee_split")}
          </p>

          <div className="mt-8">
            <button
              onClick={open}
              className="btn-premium inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              {t("nav_cta")}
              <ArrowRight size={16} strokeWidth={2} />
            </button>
            <div className="mt-3.5 text-xs text-muted-foreground">{t("price_cta_note")}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
