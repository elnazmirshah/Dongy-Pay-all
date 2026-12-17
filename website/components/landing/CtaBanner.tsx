"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { useWaitlist } from "./WaitlistContext";

export function CtaBanner() {
  const { t } = useLanguage();
  const { open } = useWaitlist();
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div
          className="grid gap-8 rounded-[2rem] p-6 sm:p-10 text-white md:grid-cols-[1.4fr_1fr] md:items-center md:gap-12 md:p-14"
          style={{ background: "#075342" }}
        >
          <div className="text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
              <Sparkles size={14} strokeWidth={1.8} />
              <span>{t("cta_eyebrow")}</span>
            </div>
            <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              {t("cta_title")}
            </h2>
            <p className="mt-4 text-pretty text-base text-white/90 md:text-lg">
              {t("cta_body")}
            </p>
          </div>
          <div className="flex justify-center md:justify-end">
            <button
              onClick={open}
              className="inline-flex items-center gap-2 min-h-12 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary-deep shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg"
              style={{ color: "var(--primary-deep)" }}
            >
              {t("cta_btn")}
              <ArrowRight size={16} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
