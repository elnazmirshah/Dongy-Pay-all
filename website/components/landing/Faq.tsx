"use client";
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
 return <section className="mx-auto max-w-4xl px-6 py-14 md:py-20"><h2 className="text-center text-balance text-3xl font-semibold">{nl?"Veelgestelde vragen":"Frequently asked questions"}</h2><div className="mt-10 divide-y rounded-2xl border bg-card px-5">{rows.map(([q,a])=><details key={q} className="py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a}</p></details>)}</div><div className="mt-8 flex justify-center"><a className="inline-flex min-h-12 items-center rounded-full border border-primary px-5 font-semibold text-primary" href="mailto:hello@dongypay.com?subject=DongyPay%20demo">{nl?"Vraag een demo aan":"Request a demo"}</a></div></section>;
}
