"use client";

import Link from "next/link";
import { BrandWatermark } from "@/components/brand/Brand";
import { UploadedLogo } from "@/components/brand/UploadedLogo";
import { useLanguage } from "./LanguageContext";

export function Footer() {
  const { t } = useLanguage();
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
        className="absolute left-1/2 bottom-6 -translate-x-1/2 text-primary"
        width="min(110%, 1000px)"
        opacity={0.07}
      />
      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <UploadedLogo className="h-9 w-auto max-w-full text-[#055548] dark:text-white" />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">{t("footer_tag")}</p>

          </div>

          <FooterCol title={t("footer_nav")}>
            <FooterLink href="/">{t("nav_home")}</FooterLink>
            <FooterLink href="/#about">{t("nav_about")}</FooterLink>
            <FooterLink href="/#how">{t("nav_for_restaurants")}</FooterLink>
            <FooterLink href="/pricing">{t("footer_pricing")}</FooterLink>
          </FooterCol>

          <FooterCol title={t("footer_legal")}>
            <FooterLink href="/privacy">{t("privacy_link")}</FooterLink>
            <FooterLink href="/terms">{t("terms_link")}</FooterLink>
          </FooterCol>

          <FooterCol title={t("footer_contact")}>
            <FooterLink href="mailto:hello@dongypay.com">hello@dongypay.com</FooterLink>
            <li className="text-sm text-muted-foreground">Rotterdam, Netherlands</li>
          </FooterCol>
        </div>

        <div className="mt-12 flex flex-col gap-1 border-t border-border pt-6 text-sm text-muted-foreground">
          <div>
            © {year} Dongy. {t("footer_rights")}
          </div>
          <div>{t("footer_closing")}</div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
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
        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        {children}
      </Cmp>
    </li>
  );
}
