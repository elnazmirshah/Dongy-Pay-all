"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { useWaitlist } from "./WaitlistContext";

export function CtaBanner() {
  const { t } = useLanguage();
  const { open } = useWaitlist();
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div
          className="grid gap-8 rounded-[2rem] p-6 sm:p-10 text-white md:grid-cols-[1.4fr_1fr] md:items-center md:gap-12 md:p-14"
          style={{ background: "#073a2d" }}
        >
          <div>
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
          <div className="flex md:justify-end">
            <button
              onClick={open}
              className="inline-flex items-center gap-2 min-h-12 rounded-full bg-[#a5e8bd] px-6 py-3 text-base font-semibold text-[#073a2d] transition-colors hover:bg-[#c1f3d0]"
              style={{ color: "#073a2d" }}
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
