"use client";
import { useLanguage } from "./LanguageContext";
import { Check, CreditCard, QrCode, Receipt, SplitSquareHorizontal } from "lucide-react";

export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full max-w-[208px] rounded-[1.4rem] border border-foreground/10 bg-foreground p-1.5 shadow-xl">
      <div className="rounded-[1.05rem] bg-background overflow-hidden">
        <div className="flex items-center justify-between px-3 py-1.5 text-[11px] font-medium text-foreground/70">
          <span>9:41</span>
          <span className="h-0.5 w-6 rounded-full bg-foreground/20" />
          <span>100%</span>
        </div>
        <div className="flex flex-col gap-1.5 px-2.5 pb-3 pt-1 min-h-[220px]">{children}</div>
      </div>
    </div>
  );
}

const ITEMS = [
  { name: "Risotto", price: "€24.50" },
  { name: "Burrata", price: "€14.00" },
  { name: "Ribeye", price: "€38.00" },
  { name: "House Red", price: "€9.50" },
];

function MockHeader({
  Icon,
  label,
}: {
  Icon: typeof Receipt;
  label: string;
}) {
  return (
    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
      <Icon size={12} strokeWidth={1.6} />
      <span>{label}</span>
    </div>
  );
}

export function ScanMock() {
  const { lang } = useLanguage();
  const nl = lang === "NL";
  return (
    <PhoneFrame>
      <div className="text-center text-[11px] uppercase tracking-widest text-primary">{nl ? "Tafel 14" : "Table 14"}</div>
      <div className="mt-1 flex justify-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-foreground/95">
          <QrCode className="h-16 w-16 text-background" strokeWidth={1.5} />
        </div>
      </div>
      <div className="mt-auto text-center">
        <div className="text-xs font-semibold text-foreground">{nl ? "Scan voor je rekening" : "Scan to open your bill"}</div>
        <div className="mt-0.5 text-[11px] text-muted-foreground">{nl ? "Geen app nodig" : "No app required"}</div>
      </div>
    </PhoneFrame>
  );
}

export function BillMock() {
  const { lang } = useLanguage();
  const nl = lang === "NL";
  return (
    <PhoneFrame>
      <MockHeader Icon={Receipt} label={nl ? "Rekening" : "Live Bill"} />
      <div className="mt-1 flex flex-col gap-1">
        {ITEMS.map((it) => (
          <div
            key={it.name}
            className="flex items-center justify-between rounded-md bg-secondary/70 px-2 py-1 text-xs"
          >
            <span className="text-foreground">{it.name}</span>
            <span className="tabular-nums text-muted-foreground">{it.price}</span>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-border pt-1.5 text-xs font-semibold">
        <span>{nl ? "Totaal" : "Total"}</span>
        <span className="tabular-nums">{nl ? "€86,00" : "€86.00"}</span>
      </div>
    </PhoneFrame>
  );
}

export function SplitMock() {
  const { lang } = useLanguage();
  const nl = lang === "NL";
  const mine = new Set(["Risotto", "Burrata", "House Red"]);
  return (
    <PhoneFrame>
      <MockHeader Icon={SplitSquareHorizontal} label={nl ? "Jouw items" : "Your items"} />
      <div className="mt-1 flex flex-col gap-1">
        {ITEMS.map((it) => {
          const isMine = mine.has(it.name);
          return (
            <div
              key={it.name}
              className={
                "flex items-center gap-1.5 rounded-md px-2 py-1 text-xs " +
                (isMine
                  ? "border border-primary/30 bg-accent/60 text-foreground"
                  : "border border-border bg-card text-muted-foreground")
              }
            >
              <span
                className={
                  "inline-flex h-3 w-3 items-center justify-center rounded-sm border " +
                  (isMine ? "border-primary bg-primary text-white" : "border-border bg-background")
                }
              >
                {isMine && <Check size={8} strokeWidth={3} />}
              </span>
              <span>{it.name}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-auto rounded-md bg-primary/10 px-2 py-1 text-center text-[11px] font-semibold text-primary">
        {nl ? "+ 10% fooi (€4,80)" : "+ 10% tip (€4.80)"}
      </div>
    </PhoneFrame>
  );
}

export function PayMock() {
  const { lang } = useLanguage();
  const nl = lang === "NL";
  return (
    <PhoneFrame>
      <MockHeader Icon={CreditCard} label={nl ? "Betaal jouw deel" : "Pay your share"} />
      <div className="mt-1 rounded-lg bg-foreground p-2.5 text-background">
        <div className="text-[11px] uppercase tracking-widest opacity-70">{nl ? "Jouw deel incl. fooi" : "Your share incl. tip"}</div>
        <div className="mt-0.5 text-xl font-semibold tabular-nums">{nl ? "€52,80" : "€52.80"}</div>
        <div
          className="mt-2 rounded-full py-1 text-center text-xs font-semibold text-primary-foreground"
          style={{ background: "var(--primary-glow)" }}
        >
          {nl ? "Betalen" : "Pay"}
        </div>
      </div>
      <div className="mt-auto flex items-center gap-1 rounded-md bg-accent/60 px-2 py-1.5 text-[11px] text-primary">
        <Check size={10} strokeWidth={2.5} />
        <span>{nl ? "Tafel sluit na volledige betaling" : "Table auto-closed when paid"}</span>
      </div>
    </PhoneFrame>
  );
}
