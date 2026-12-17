"use client";

import Link from "next/link";
import { BrandWatermark } from "@/components/brand/Brand";
import { UploadedLogo } from "@/components/brand/UploadedLogo";
import { useLanguage } from "./LanguageContext";

export function Footer() {
  const { t, lang } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      <div
        aria-hidden="true"
        className="radial-blur"
        style={{
          right: -100,
          top: 0,
          width: 500,
          height: 300,
          opacity: 0.08,
          background: "var(--primary-glow)",
        }}
      />
      <BrandWatermark
        className="absolute left-1/2 -bottom-12 -translate-x-1/2 text-primary"
        width="min(90%, 700px)"
        opacity={0.07}
      />
      <div className="relative mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <UploadedLogo className="h-9 w-auto max-w-full text-[#055548] dark:text-white" />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">{t("footer_tag")}</p>

          </div>

          <FooterCol title={t("footer_nav")}>
            <FooterLink href="/">{t("nav_home")}</FooterLink>
            <FooterLink href="/#about">{t("nav_about")}</FooterLink>
            <FooterLink href="/#how">{t("nav_for_restaurants")}</FooterLink>
            <FooterLink href="/#solutions">{lang === "NL" ? "Oplossingen" : "Solutions"}</FooterLink>
            <FooterLink href="/pricing">{t("footer_pricing")}</FooterLink>
          </FooterCol>

          <FooterCol title={t("footer_legal")}>
            <FooterLink href="/privacy">{t("privacy_link")}</FooterLink>
            <FooterLink href="/terms">{t("terms_link")}</FooterLink>
          </FooterCol>

          <FooterCol title={t("footer_contact")} className="col-span-2 md:col-span-1">
            <FooterLink href="mailto:hello@dongypay.com">hello@dongypay.com</FooterLink>
            <li className="text-sm text-muted-foreground">Rotterdam, Netherlands</li>
          </FooterCol>
        </div>

        <div className="mt-10 flex flex-col gap-2 sm:flex-row sm:justify-between border-t border-border pt-6 text-sm text-muted-foreground">
          <div>
            © {year} Dongy. {t("footer_rights")}
          </div>
          <div>{t("footer_closing")}</div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground">{title}</h4>
      <ul className="mt-4 flex flex-col gap-2">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const isInternal = href.startsWith("/") && !href.startsWith("//");
  const Cmp: typeof Link | "a" = isInternal ? Link : "a";
  return (
    <li>
      <Cmp
        href={href}
        className="break-all text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        {children}
      </Cmp>
    </li>
  );
}
