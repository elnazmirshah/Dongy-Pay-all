"use client";
import { ChevronDown, Mail } from "lucide-react";
import { useLanguage } from "./LanguageContext";
export function Faq(){
 const {lang}=useLanguage();const nl=lang==="NL";
 const rows=nl?[
 ["Is DongyPay al beschikbaar?","We bereiden een pilot voor. De wachtlijst is geen garantie op deelname."],
 ["Welke kassasystemen worden ondersteund?","Kassa-integraties zijn gepland. Compatibiliteit wordt per restaurant besproken; er zijn nog geen bevestigde integraties in deze versie."],
 ["Hoe zit het met veiligheid?","Deze website verwerkt geen betalingen of kaartgegevens. De beoogde betaalstroom gebruikt een betaaldienstverlener; de definitieve beveiligings- en betaalopzet wordt vóór lancering bevestigd."],
 ["Wat kost de pilot?","Een pilot van zes maanden is voorgesteld. Eventuele vrijstelling van abonnementskosten, transactiekosten en andere voorwaarden worden schriftelijk vastgelegd."],
 ["Kan ik een demo bespreken?","Stuur een e-mail naar hello@dongypay.com om een gesprek aan te vragen."]
 ]:[
 ["Is DongyPay available now?","We are preparing a pilot. Joining the waitlist does not guarantee participation."],
 ["Which POS systems are supported?","POS integrations are planned. Compatibility is discussed per venue; no integrations are confirmed in this version."],
 ["How are payments secured?","This website does not process payments or card details. The planned payment flow uses a payment provider; the final security and payment arrangements will be confirmed before launch."],
 ["What does the pilot cost?","A six-month pilot is proposed. Any subscription waivers, transaction fees and other terms will be agreed in writing."],
 ["Can I discuss a demo?","Email hello@dongypay.com to request a conversation."]];
 return <section className="border-y border-border bg-secondary/50 py-12 md:py-20"><div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
 <div><h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">{nl?"Veelgestelde vragen":"Frequently asked questions"}</h2>
 <a className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full border border-primary px-5 text-base font-semibold text-primary hover:bg-accent" href="mailto:hello@dongypay.com?subject=DongyPay%20demo"><Mail size={18} aria-hidden="true"/>{nl?"Vraag een demo aan":"Request a demo"}</a></div>
 <div className="divide-y divide-border rounded-2xl border border-border bg-card px-4 sm:px-6">{rows.map(([q,a])=><details key={q} className="group py-2"><summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-lg text-base font-semibold [&::-webkit-details-marker]:hidden">{q}<ChevronDown size={20} className="shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true"/></summary><p className="pb-4 pr-6 text-base leading-relaxed text-muted-foreground">{a}</p></details>)}</div>
 </div></section>;
}
