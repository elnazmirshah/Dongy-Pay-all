"use client";

import Link from "next/link";
import { UploadedLogo } from "@/components/brand/UploadedLogo";
import { useLanguage } from "./LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-6 md:py-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-[1.3fr_1fr_1fr] lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" aria-label="Dongy home"><UploadedLogo className="w-[170px]" tagline /></Link>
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

          <FooterCol title={t("footer_contact")} className="col-span-2 md:col-span-1">
            <FooterLink href="mailto:hello@dongypay.com">hello@dongypay.com</FooterLink>
            <li className="text-sm text-muted-foreground">Rotterdam, Netherlands</li>
          </FooterCol>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-5 text-sm sm:flex-row sm:justify-between text-muted-foreground">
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
      <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      <ul className="mt-3 flex flex-col gap-1">{children}</ul>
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
        className="inline-block min-h-10 max-w-full py-2 [overflow-wrap:anywhere] text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        {children}
      </Cmp>
    </li>
  );
}
