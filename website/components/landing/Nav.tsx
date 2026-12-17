"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Dialog as DialogPrimitive, DropdownMenu } from "radix-ui";
import { UploadedLogo } from "@/components/brand/UploadedLogo";
import { useLanguage, type Lang } from "./LanguageContext";
import { SOLUTIONS, copy, statusLabel } from "@/lib/solutions";
import { SolutionIcon } from "./Solutions";
import { useWaitlist } from "./WaitlistContext";
import { cn } from "@/lib/utils";

export function Nav() {
  const { lang, setLang, t } = useLanguage();
  const { open } = useWaitlist();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The transparent/white nav style only works over the homepage's dark hero.
  // On every other route there's no dark hero, so force the solid style so the
  // links and brand stay readable at the top of the page (not just after scroll).
  const solid = scrolled || pathname !== "/";

  const links: { href: string; label: string }[] = [
    { href: "/", label: t("nav_home") },
    { href: "/#about", label: t("nav_about") },
    { href: "/#how", label: t("nav_for_restaurants") },
    { href: "/#solutions", label: lang === "NL" ? "Oplossingen" : "Solutions" },
    { href: "/pricing", label: t("nav_pricing") },
    { href: "/demo", label: lang === "NL" ? "Probeer de demo" : "Try Demo" },
  ];

  const active = (href: string) => href === "/pricing" ? pathname.startsWith("/pricing") : href === pathname;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        solid
          ? "h-16 lg:h-20 bg-background/85 backdrop-blur saturate-150 border-b border-border text-foreground"
          : "h-16 lg:h-20 bg-transparent text-white",
      )}
    >
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[70] focus:rounded-lg focus:bg-background focus:px-4 focus:py-3 focus:text-foreground">{lang === "NL" ? "Naar hoofdinhoud" : "Skip to content"}</a>
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="Dongy home" className="flex shrink-0 items-center">
          <UploadedLogo className={cn("h-7 w-auto shrink-0 lg:h-8", solid ? "text-[#055548] dark:text-white" : "text-white")} />
        </Link>

        <nav className="hidden items-center gap-4 text-sm font-medium xl:flex">
          {links.map((l) => {
            if(l.href === "/#solutions") return <SolutionsMenu key={l.href} lang={lang} active={pathname.startsWith("/solutions/")} />;
            const isAnchor = l.href.startsWith("#") || l.href === "/demo";
            const Cmp: typeof Link | "a" = isAnchor ? "a" : Link;
            return (
              <Cmp key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined} className={cn(l.href === "/demo" ? "inline-flex min-h-11 items-center rounded-full border border-current px-4 font-semibold transition-colors hover:opacity-80" : "hover:opacity-80", active(l.href) && "underline underline-offset-8")}>
                {l.label}
              </Cmp>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden xl:inline-flex">
            <LangSwitcher lang={lang} setLang={setLang} scrolled={solid} />
          </div>

          <button
            onClick={open}
            className="btn-premium inline-flex items-center gap-2 rounded-full min-h-11 px-4 py-2 text-sm font-semibold"
          >
            <span className="hidden sm:inline">{t("nav_cta")}</span>
            <span className="sm:hidden">{t("nav_cta_short")}</span>
            <ArrowRight size={14} strokeWidth={2} />
          </button>

          <DialogPrimitive.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <DialogPrimitive.Trigger
              aria-label={t("nav_menu_open")}
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors xl:hidden",
                solid
                  ? "border-border bg-secondary hover:bg-accent"
                  : "border-white/30 bg-white/10 hover:bg-white/20",
              )}
            >
              <Menu size={18} strokeWidth={2} />
            </DialogPrimitive.Trigger>

            <DialogPrimitive.Portal>
              <DialogPrimitive.Overlay
                className={cn(
                  "fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm",
                  "data-[state=open]:animate-in data-[state=open]:fade-in-0",
                  "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
                )}
              />
              <DialogPrimitive.Content
                className={cn(
                  "fixed inset-y-0 right-0 z-[61] flex w-full max-w-[320px] flex-col",
                  "border-l border-border bg-background text-foreground shadow-xl outline-none",
                  "data-[state=open]:animate-in data-[state=open]:slide-in-from-right",
                  "data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right",
                  "duration-200",
                )}
              >
                <DialogPrimitive.Description className="sr-only">{t("nav_menu_title")}</DialogPrimitive.Description>
                <DialogPrimitive.Title className="sr-only">
                  {t("nav_menu_title")}
                </DialogPrimitive.Title>

                <div className="flex h-16 items-center justify-between border-b border-border px-6">
                  <UploadedLogo className="h-7 w-auto text-[#055548] dark:text-white" />
                  <DialogPrimitive.Close
                    aria-label={t("nav_menu_close")}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-secondary hover:bg-accent"
                  >
                    <X size={18} strokeWidth={2} />
                  </DialogPrimitive.Close>
                </div>

                <nav className="overflow-y-auto flex flex-1 flex-col gap-1 px-4 py-6">
                  {links.map((l) => {
                    if(l.href === "/#solutions") return <div key={l.href} className="my-2 rounded-xl border border-border p-3"><DialogPrimitive.Close asChild><Link href="/#solutions" className="flex min-h-11 items-center gap-2 font-semibold">{l.label}<ArrowRight size={16}/></Link></DialogPrimitive.Close>{[0,1].map(group=><div key={group} className="mt-3"><p className="px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{lang==="NL"?(group===0?"Gastervaring":"Slimme bedrijfsvoering"):(group===0?"Guest experience":"Smart operations")}</p>{SOLUTIONS.filter(s=>s.group===group).map(s=><DialogPrimitive.Close key={s.slug} asChild><Link href={"/solutions/"+s.slug} className="flex min-h-11 items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium hover:bg-accent"><span className="shrink-0 text-primary"><SolutionIcon solution={s} size={17}/></span><span>{copy(s,lang).title}{s.status==="soon"&&<span className="block text-xs text-primary">{lang==="NL"?"Binnenkort":"Coming soon"}</span>}</span></Link></DialogPrimitive.Close>)}</div>)}</div>;
                    const isAnchor = l.href.startsWith("#") || l.href === "/demo";
                    const Cmp: typeof Link | "a" = isAnchor ? "a" : Link;
                    return (
                      <DialogPrimitive.Close key={l.href} asChild>
                        <Cmp
                          href={l.href}
                          aria-current={active(l.href) ? "page" : undefined}
                          className="flex min-h-[48px] items-center rounded-lg px-3 text-lg font-semibold text-foreground transition-colors hover:bg-accent"
                        >
                          {l.label}
                        </Cmp>
                      </DialogPrimitive.Close>
                    );
                  })}
                </nav>

                <div className="border-t border-border px-6 py-5">
                  <div className="mb-4 flex items-center justify-between">
                    <LangSwitcher lang={lang} setLang={setLang} scrolled />
                  </div>
                  <DialogPrimitive.Close asChild>
                    <button
                      onClick={open}
                      className="btn-premium inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold"
                    >
                      {t("nav_cta")}
                      <ArrowRight size={14} strokeWidth={2} />
                    </button>
                  </DialogPrimitive.Close>
                </div>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          </DialogPrimitive.Root>
        </div>
      </div>
    </header>
  );
}

function LangSwitcher({
  lang,
  setLang,
  scrolled,
}: {
  lang: Lang;
  setLang: (lang: Lang) => void;
  scrolled: boolean;
}) {
  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        "inline-flex items-center rounded-full border p-0.5 text-xs font-semibold",
        scrolled ? "border-border bg-secondary" : "border-white/30 bg-white/10",
      )}
    >
      {(["EN", "NL"] as const).map((l) => (
        <button
          key={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={cn(
            "rounded-full min-h-10 px-2.5 py-1 transition-colors",
            lang === l
              ? scrolled
                ? "bg-foreground text-background"
                : "bg-white text-primary-deep"
              : "opacity-70 hover:opacity-100",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function SolutionsMenu({lang,active}:{lang:Lang;active:boolean}){
 const nl=lang==="NL";
 return <DropdownMenu.Root>
 <DropdownMenu.Trigger className={cn("inline-flex min-h-11 items-center gap-1 rounded-lg px-1 font-medium hover:text-primary",active&&"underline underline-offset-8")} aria-label={nl?"Oplossingen":"Solutions"}>{nl?"Oplossingen":"Solutions"}<ChevronDown size={15} aria-hidden="true"/></DropdownMenu.Trigger>
 <DropdownMenu.Portal><DropdownMenu.Content align="center" sideOffset={12} collisionPadding={16} className="z-[70] w-[min(580px,calc(100vw-32px))] rounded-2xl border border-border bg-popover p-4 text-popover-foreground shadow-xl outline-none">
 <div className="grid gap-3 sm:grid-cols-2">{[0,1].map(group=><DropdownMenu.Group key={group}><DropdownMenu.Label className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{nl?(group===0?"Gastervaring":"Slimme bedrijfsvoering"):(group===0?"Guest experience":"Smart operations")}</DropdownMenu.Label>{SOLUTIONS.filter(s=>s.group===group).map(s=><DropdownMenu.Item key={s.slug} asChild><Link href={"/solutions/"+s.slug} className="flex min-h-14 items-center gap-3 rounded-xl px-3 py-2 text-sm outline-none data-[highlighted]:bg-accent"><span className="shrink-0 text-primary"><SolutionIcon solution={s}/></span><span className="min-w-0 flex-1"><span className="block font-semibold">{copy(s,lang).title}</span>{statusLabel(s,nl)&&<span className="mt-0.5 block text-xs text-muted-foreground">{statusLabel(s,nl)}</span>}</span></Link></DropdownMenu.Item>)}</DropdownMenu.Group>)}</div><DropdownMenu.Separator className="my-3 h-px bg-border"/><DropdownMenu.Item asChild><Link href="/#solutions" className="flex min-h-10 items-center justify-between rounded-lg px-3 text-sm font-semibold text-primary outline-none data-[highlighted]:bg-accent">{nl?"Bekijk alle oplossingen":"View all solutions"}<ArrowRight size={16}/></Link></DropdownMenu.Item>
 </DropdownMenu.Content></DropdownMenu.Portal></DropdownMenu.Root>;
}
