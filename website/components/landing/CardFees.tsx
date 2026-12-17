"use client";

import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { PRICING_FEE_ROWS, ZONES, ZONE_LABEL_KEYS } from "@/lib/pricing";
import { useLanguage } from "./LanguageContext";

// Public card-fees explainer. Two render paths over the SAME data
// (PRICING_FEE_ROWS): a semantic <table> on md+, and one stacked card per
// transaction type on mobile so a 3x3 grid never gets crushed on a phone.
// Fees are exact numbers (no "from €X"). Method-agnostic — no Stripe/iDEAL/POS.

export function CardFees() {
  const { t } = useLanguage();

  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent-foreground">
            <Sparkles size={14} strokeWidth={1.8} />
            <span>{t("fees_eyebrow")}</span>
          </div>
          <h1 className="text-gradient mt-6 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            {t("fees_title")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base text-muted-foreground md:text-lg">
            {t("fees_intro")}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-pretty text-sm font-medium text-foreground">
            {t("fees_split_note")}
          </p>
        </div>

        {/* Desktop: semantic table */}
        <div className="glass-card mt-10 hidden rounded-2xl px-4 py-2 md:block">
          <table className="w-full border-collapse">
            <caption className="caption-top pb-3 pt-3 text-left text-sm text-muted-foreground">
              {t("fees_caption")}
            </caption>
            <thead>
              <tr>
                <th
                  scope="col"
                  className="px-4 pb-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  {t("fees_col_type")}
                </th>
                {ZONES.map((zone) => (
                  <th
                    key={zone}
                    scope="col"
                    className="px-4 pb-3.5 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    {t(ZONE_LABEL_KEYS[zone])}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PRICING_FEE_ROWS.map((row) => (
                <tr key={row.id} className="transition-colors hover:bg-secondary/60">
                  <th
                    scope="row"
                    className="border-t border-border px-4 py-4 text-left text-sm font-semibold"
                  >
                    {t(row.labelKey)}
                  </th>
                  {ZONES.map((zone) => (
                    <td
                      key={zone}
                      className="border-t border-border px-4 py-4 text-right text-sm tabular-nums"
                    >
                      {row.fees[zone].fee}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: one stacked card per transaction type */}
        <div className="mt-8 grid gap-4 md:hidden">
          {PRICING_FEE_ROWS.map((row) => (
            <div key={row.id} className="glass-card rounded-2xl p-5">
              <h2 className="text-base font-semibold">{t(row.labelKey)}</h2>
              <dl className="mt-1">
                {ZONES.map((zone) => (
                  <div
                    key={zone}
                    className="flex items-center justify-between border-t border-border py-2.5 text-sm"
                  >
                    <dt className="text-muted-foreground">{t(ZONE_LABEL_KEYS[zone])}</dt>
                    <dd className="font-medium tabular-nums">{row.fees[zone].fee}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <p className="mt-4 px-1.5 text-xs text-muted-foreground">{t("fees_footnote")}</p>

        <div className="mt-10 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
          >
            <ArrowLeft size={15} strokeWidth={2} />
            {t("fees_back")}
          </Link>
        </div>
      </div>
    </section>
  );
}
