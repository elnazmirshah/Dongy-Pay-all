"use client";
import { useState } from "react";
import { MONTHLY_CENTS, transactionCost, splitTotal, type PaymentMethod } from "@/lib/calculations";
import { useLanguage } from "./LanguageContext";
const items = [{name:"Risotto", cents:2450},{name:"Burrata",cents:1400},{name:"Ribeye",cents:3800},{name:"House red",cents:950}];
const field = "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-base";
export function SplitDemo() {
  const {lang} = useLanguage(); const nl=lang === "NL";
  const [selected,setSelected]=useState<number[]>([0,1,3]); const [tip,setTip]=useState(10);
  const money=(c:number)=>new Intl.NumberFormat(nl?"nl-NL":"en-IE",{style:"currency",currency:"EUR"}).format(c/100);
  const total=splitTotal(selected.map(i=>items[i].cents),tip);
  return <section id="demo" className="mx-auto max-w-3xl px-5 py-14 md:py-20">
    <h2 className="text-center text-3xl font-semibold">{nl?"Probeer het zelf":"Try the split experience"}</h2>
    <p className="mt-3 text-center text-muted-foreground">{nl?"Interactief voorbeeld. Er wordt niets betaald.":"Interactive example. No real payment is made."}</p>
    <div className="mt-7 rounded-2xl border bg-card p-5 sm:p-8">
      <fieldset><legend className="mb-3 font-semibold">{nl?"Kies jouw items":"Select your items"}</legend>
      {items.map((item,i)=><label key={item.name} className="flex min-h-12 cursor-pointer items-center gap-3 border-b py-2"><input type="checkbox" checked={selected.includes(i)} onChange={()=>setSelected(old=>old.includes(i)?old.filter(x=>x!==i):[...old,i])} className="size-5 accent-primary"/><span className="flex-1">{item.name}</span><span>{money(item.cents)}</span></label>)}</fieldset>
      <label className="mt-5 block text-sm font-medium">{nl?"Fooi":"Tip"}<select className={field+" mt-2"} value={tip} onChange={e=>setTip(Number(e.target.value))}>{[0,5,10,15].map(t=><option key={t} value={t}>{t}%</option>)}</select></label>
      <dl className="mt-6 space-y-2" aria-live="polite"><div className="flex justify-between"><dt>{nl?"Subtotaal":"Subtotal"}</dt><dd>{money(total.subtotal)}</dd></div><div className="flex justify-between"><dt>{nl?"Fooi":"Tip"}</dt><dd>{money(total.tip)}</dd></div><div className="flex justify-between border-t pt-3 text-xl font-bold"><dt>{nl?"Jouw totaal":"Your total"}</dt><dd>{money(total.total)}</dd></div></dl>
    </div>
  </section>;
}
export function FeeCalculator() {
  const {lang}=useLanguage(); const nl=lang==="NL";
  const [amount,setAmount]=useState(25); const [count,setCount]=useState(200); const [method,setMethod]=useState<PaymentMethod>("ideal");
  const cost=transactionCost(Math.round(amount*100),method);
  const money=(c:number)=>new Intl.NumberFormat(nl?"nl-NL":"en-IE",{style:"currency",currency:"EUR"}).format(c/100);
  return <section className="mx-auto max-w-3xl px-5 pb-16"><h2 className="text-2xl font-semibold">{nl?"Schat je maandelijkse kosten":"Estimate your monthly costs"}</h2><p className="mt-2 text-sm text-muted-foreground">{nl?"Indicatief, exclusief toepasselijke belasting. Geen offerte.":"Illustrative, excluding applicable tax. Not a quote."}</p><div className="mt-5 grid gap-4 rounded-2xl border bg-card p-5 sm:p-7">
  <label className="text-sm font-medium">{nl?"Gemiddelde betaling (€)":"Average payment (€)"}<input className={field+" mt-1"} type="number" min="1" max="10000" step="0.01" value={amount} onChange={e=>setAmount(Math.min(10000,Math.max(0,Number(e.target.value)||0)))}/></label>
  <label className="text-sm font-medium">{nl?"Betalingen per maand":"Payments per month"}<input className={field+" mt-1"} type="number" min="0" max="100000" value={count} onChange={e=>setCount(Math.min(100000,Math.max(0,Math.floor(Number(e.target.value)||0))))}/></label>
  <label className="text-sm font-medium">{nl?"Betaalmethode":"Payment method"}<select className={field+" mt-1"} value={method} onChange={e=>setMethod(e.target.value as PaymentMethod)}><option value="ideal">iDEAL</option><option value="eea">{nl?"Standaard EER-kaart":"Standard EEA card"}</option><option value="international">{nl?"Internationale kaart":"International card"}</option></select></label>
  <dl aria-live="polite" className="space-y-2 rounded-xl bg-secondary p-4 text-sm"><div className="flex justify-between"><dt>{nl?"Platform per maand":"Monthly platform"}</dt><dd>{money(MONTHLY_CENTS)}</dd></div><div className="flex justify-between"><dt>{nl?"Platform per transactie":"Platform per payment"}</dt><dd>{money(cost.platform)}</dd></div><div className="flex justify-between"><dt>{nl?"Verwerking per transactie":"Processing per payment"}</dt><dd>{money(cost.processing)}</dd></div><div className="flex justify-between border-t pt-3 font-semibold text-base"><dt>{nl?"Totaal per maand":"Monthly total"}</dt><dd>{money(MONTHLY_CENTS+count*cost.total)}</dd></div></dl></div></section>;
}
export function SavingsCalculator(){
 const {lang}=useLanguage();const nl=lang==="NL";const [tables,setTables]=useState(20);const [minutes,setMinutes]=useState(3);const [days,setDays]=useState(25);const [wage,setWage]=useState(20);const hours=tables*minutes*days/60;
 return <section className="mx-auto max-w-3xl px-5 pb-14"><h2 className="text-2xl font-semibold">{nl?"Schat potentiële tijdwinst":"Estimate potential time savings"}</h2><p className="mt-2 text-sm text-muted-foreground">{nl?"Eigen aannames, geen gemeten resultaat.":"Your assumptions, not measured results."}</p><div className="mt-5 grid gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-2">{[{label:nl?"Groepstafels per dag":"Group tables per day",v:tables,set:setTables,max:1000},{label:nl?"Minuten bespaard per tafel":"Minutes saved per table",v:minutes,set:setMinutes,max:60},{label:nl?"Open dagen per maand":"Open days per month",v:days,set:setDays,max:31},{label:nl?"Personeelskosten per uur (€)":"Staff cost per hour (€)",v:wage,set:setWage,max:500}].map(f=><label key={f.label} className="text-sm font-medium">{f.label}<input className={field+" mt-1"} type="number" min="0" max={f.max} value={f.v} onChange={e=>f.set(Math.min(f.max,Math.max(0,Number(e.target.value)||0)))}/></label>)}<p className="rounded-xl bg-secondary p-4 font-semibold sm:col-span-2" aria-live="polite">{hours.toFixed(1)} {nl?"uur per maand":"hours per month"} · €{(hours*wage).toFixed(2)} {nl?"potentiële waarde, geen netto besparing":"potential value, not net savings"}</p></div></section>;
}
