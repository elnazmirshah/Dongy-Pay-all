"use client";

import type { ReactNode } from "react";
import { ArrowRight, Banknote, Check, ChevronRight, CreditCard, QrCode, Wallet } from "lucide-react";
import { UploadedLogo } from "@/components/brand/UploadedLogo";
import { useLanguage } from "./LanguageContext";

// Display-only miniatures based on the original demo's actual table 5 route,
// AppHeader, BillItemCard, SplitModeTabs, TipSelector and PaymentChoice.
// All amounts come from the seeded demo bill, not a live payment session.
const example = [
  { en: "Truffle Burger", nl: "Truffelburger", qty: 1, unit: 18.5, paid: 1, selected: 0 },
  { en: "Sweet Potato Fries", nl: "Zoete-aardappelfriet", qty: 2, unit: 6.5, paid: 0, selected: 1 },
  { en: "Caesar Salad", nl: "Caesarsalade", qty: 1, unit: 14, paid: 0, selected: 1 },
  { en: "Sparkling Water", nl: "Bruiswater", qty: 2, unit: 3.5, paid: 0, selected: 1 },
  { en: "Tiramisu", nl: "Tiramisu", qty: 1, unit: 8.5, paid: 0, selected: 0 },
];
const billTotal = example.reduce((sum, item) => sum + item.unit * item.qty, 0);
const remaining = example.reduce((sum, item) => sum + item.unit * (item.qty - item.paid), 0);
const subtotal = example.reduce((sum, item) => sum + item.unit * item.selected, 0);
const tip = Math.round(subtotal * 10) / 100;
const total = subtotal + tip;
function money(amount: number, nl: boolean) {
  return new Intl.NumberFormat(nl ? "nl-NL" : "en-IE", { style: "currency", currency: "EUR" }).format(amount);
}
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden="true" className="w-full max-w-[246px] select-none rounded-[1.7rem] bg-[#17251e] p-[5px] shadow-xl ring-1 ring-white/15">
      <div className="flex min-h-[344px] flex-col overflow-hidden rounded-[1.4rem] bg-[#f7faf8] text-[#183127]">
        <div className="flex items-center justify-between px-3 pt-2 pb-1 text-[9px] font-semibold">
          <span>9:41</span><span className="h-1 w-12 rounded-full bg-[#17251e]" /><span>100%</span>
        </div>
        {children}
      </div>
    </div>
  );
}
function Header({ nl, table = true }: { nl: boolean; table?: boolean }) {
  return <div className="flex items-center justify-between gap-1 border-b border-[#e1e9e3] px-3 py-2">
    <UploadedLogo className="h-3.5 w-auto shrink-0 text-[#055548]" />
    {table && <span className="min-w-0 truncate text-[8px] text-[#64756b]">Go Dutch Bistro</span>}
    <span className="rounded-full bg-[#e6eee8] px-1.5 py-0.5 text-[8px] font-bold">{nl ? "NL" : "EN"}</span>
  </div>;
}
function Summary({ nl }: { nl: boolean }) {
  return <div className="rounded-2xl bg-gradient-to-br from-[#07553d] to-[#197450] p-3 text-white shadow-sm">
    <div className="text-[9px] uppercase tracking-wide text-white/85">{nl ? "Tafel" : "Table"}</div><div className="text-2xl font-semibold leading-none">5</div>
    <div className="mt-3 flex justify-between gap-2"><div><div className="text-[8px] uppercase opacity-85">{nl ? "Totaal" : "Total"}</div><b className="text-sm">{money(billTotal, nl)}</b></div><div className="text-right"><div className="text-[8px] uppercase opacity-85">{nl ? "Resterend" : "Remaining"}</div><b className="text-sm">{money(remaining, nl)}</b></div></div>
  </div>;
}
function Bottom({ nl, amount, label }: { nl: boolean; amount: number; label: string }) {
  return <div className="mt-auto flex items-center justify-between gap-1 border-t border-[#e1e9e3] bg-white px-3 py-2">
    <div><div className="text-[8px] text-[#63756b]">{nl ? "Jouw totaal" : "Your total"}</div><strong className="text-[13px] tabular-nums">{money(amount,nl)}</strong></div>
    <span className="inline-flex items-center gap-1 rounded-full bg-[#07553d] px-2.5 py-2 text-[9px] font-semibold text-white">{label}<ArrowRight size={10}/></span>
  </div>;
}
export function ScanMock() {
  const nl = useLanguage().lang === "NL";
  return <PhoneFrame><Header nl={nl} table={false}/><div className="flex flex-1 flex-col items-center justify-center px-4 py-4 text-center">
    <div className="mb-3 inline-flex rounded-full bg-[#e2f0e5] px-2.5 py-1 text-[9px] font-medium text-[#07553d]">{nl ? "Tafel 5" : "Table 5"}</div>
    <div className="rounded-2xl border border-[#dbe8df] bg-white p-3"><QrCode size={67} strokeWidth={1.6} className="text-[#07553d]"/></div>
    <div className="mt-4 text-base font-semibold leading-tight">{nl ? "Scan. Splits. Betaal. Vertrek." : "Scan. Split. Pay. Leave."}</div>
    <p className="mt-2 text-[10px] leading-relaxed text-[#63756b]">{nl ? "Bekijk je rekening direct op je telefoon." : "See your live bill on your phone. No app, no signup."}</p>
    <span className="mt-3 rounded-full bg-[#07553d] px-3 py-2 text-[10px] font-semibold text-white">{nl ? "Probeer Tafel 5" : "Try Table 5 demo"}</span>
  </div></PhoneFrame>;
}
export function BillMock() {
  const nl = useLanguage().lang === "NL";
  return <PhoneFrame><Header nl={nl}/><div className="flex flex-1 flex-col gap-2 px-2.5 pt-2 pb-2"><Summary nl={nl}/>
    <div className="grid grid-cols-3 gap-0.5 rounded-full bg-[#e9efea] p-0.5 text-center text-[8px] font-semibold">
      <span className="px-1 py-1.5 text-[#65786b]">{nl ? "Volledig" : "Pay full"}</span>
      <span className="rounded-full bg-white px-1 py-1.5 shadow-sm">{nl ? "Per item" : "Split by item"}</span>
      <span className="px-1 py-1.5 text-[#65786b]">{nl ? "Gelijk" : "Split equally"}</span>
    </div>
    <div className="space-y-1">
    {example.map(item=><div key={item.en} className={"flex items-start justify-between gap-1 rounded-xl border p-1.5 "+(item.paid?"border-[#e1e9e3] bg-[#edf1ee] opacity-70":item.selected?"border-[#23734d] bg-[#e2f0e5]":"border-[#e1e9e3] bg-white")}>
      <div className="min-w-0"><div className="text-[9px] font-semibold leading-tight">{nl?item.nl:item.en}</div><div className="mt-0.5 text-[8px] text-[#65786b]">{money(item.unit,nl)} × {item.qty}</div>{item.paid>0&&<div className="mt-0.5 text-[8px] font-semibold text-[#167347]">{nl?"Betaald":"Paid"} · Alex</div>}</div>
      <div className="shrink-0 text-right"><div className="text-[9px] font-semibold">{money(item.unit*item.qty,nl)}</div>{!item.paid&&<span className={"mt-0.5 inline-flex items-center justify-center "+(item.qty>1?"rounded-full border border-[#dbe8df] bg-white px-1 text-[8px] font-semibold":item.selected?"size-3 rounded-sm bg-[#07553d] text-white":"size-3 rounded-sm border border-[#cbd9ce]")}>{item.qty>1?`− ${item.selected} +`:item.selected?<Check size={9}/>:null}</span>}</div>
    </div>)}
    </div>
  </div><Bottom nl={nl} amount={subtotal} label={nl?"Volgende":"Review & tip"}/></PhoneFrame>;
}
export function SplitMock() {
  const nl = useLanguage().lang === "NL";
  const options = [nl?"Geen fooi":"No tip","5%","10%","15%",nl?"Afronden":"Round up",nl?"Aangepast":"Custom"];
  return <PhoneFrame><Header nl={nl}/><div className="flex flex-1 flex-col gap-2 px-2.5 py-2"><Summary nl={nl}/>
    <div className="text-[9px] text-[#63756b]">‹ {nl?"Terug":"Back"}</div>
    <div className="rounded-2xl border border-[#e1e9e3] bg-white p-3">
      <div className="text-sm font-semibold leading-tight">{nl?"Tevreden met de service?":"Enjoyed the service?"}</div><div className="mt-1 text-[9px] text-[#63756b]">{nl?"Geef het team een fooi.":"Add a tip for the team."}</div>
      <div className="mt-3 grid grid-cols-3 gap-1.5">{options.map((label,i)=><div key={label} className={"flex min-h-[34px] flex-col items-center justify-center rounded-lg border px-1 py-1 text-center text-[9px] font-semibold "+(i===2?"border-[#07553d] bg-[#07553d] text-white":"border-[#e1e9e3] bg-white")}>{label}{i>=1&&i<=3&&<span className="text-[8px] opacity-80">{money(subtotal*i*.05,nl)}</span>}</div>)}</div>
    </div>
  </div><Bottom nl={nl} amount={total} label={nl?"Naar betaling":"Continue"}/></PhoneFrame>;
}
export function PayMock() {
  const nl = useLanguage().lang === "NL";
  const methods=[{title:"Apple Pay / Google Pay",Icon:Wallet},{title:"iDEAL",Icon:Wallet},{title:nl?"Pinpas of creditcard":"Debit or Credit Card",Icon:CreditCard},{title:nl?"Contant aan de balie":"Pay with cash at counter",Icon:Banknote}];
  return <PhoneFrame><Header nl={nl}/><div className="flex flex-1 flex-col gap-2 px-2.5 py-2">
    <Summary nl={nl}/><div className="text-[9px] text-[#63756b]">‹ {nl?"Terug":"Back"}</div><div className="text-xs font-semibold">{nl?"Kies een betaalmethode":"Choose a payment method"}</div>
    <div className="flex items-center justify-between"><span className="text-[9px] text-[#63756b]">{nl?"Te betalen":"Total to pay"}</span><strong className="text-base">{money(total,nl)}</strong></div>
    <div className="space-y-1.5">{methods.map(({title,Icon},i)=><div key={title} className={"flex items-center gap-1.5 rounded-lg border px-2 py-2 "+(i===0?"border-[#07553d] bg-[#e2f0e5]":"border-[#e1e9e3] bg-white")}><Icon size={12} className="shrink-0 text-[#07553d]"/><span className="flex-1 text-[9px] font-semibold leading-tight">{title}</span>{i===0?<Check size={12} className="text-[#07553d]"/>:<ChevronRight size={10} className="text-[#63756b]"/>}</div>)}</div>
  </div><Bottom nl={nl} amount={total} label={nl?"Nu betalen":"Pay now"}/></PhoneFrame>;
}
