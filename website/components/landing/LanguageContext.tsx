"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Lang = "EN" | "NL";

type Dict = Record<string, string>;

export const DICT: Record<Lang, Dict> = {
  EN: {
    optional: "optional", privacy_link: "Privacy policy", terms_link: "Website terms",
    err_preview: "The public waitlist is not open yet. Please check back later.",
    err_validation: "Please check your details and try again.", err_rate: "Too many requests. Please try again later.", err_server: "We could not submit your request. Please try again later.",
    nav_home: "Home",
    nav_about: "About Us",
    nav_for_restaurants: "For Restaurants",
    nav_cta: "Join the Waitlist",
    nav_cta_short: "Join",
    nav_menu_open: "Open menu",
    nav_menu_close: "Close menu",
    nav_menu_title: "Site navigation",
    hero_suffix: "For restaurants & cafés",
    hero_secondary: "See how it works",
    intro_title: "The Future of Group Restaurant Payments Starts Before Checkout.",
    intro_body:
      "We are not just another QR payment tool; we are a dedicated split-before-payment settlement platform for group dining. We enable your guests to scan a table QR code, select what they ordered, split the bill before payment, and pay their share directly online.",
    intro_pill_1: "Scan table QR",
    intro_pill_2: "Split before payment",
    intro_pill_3: "Direct settlement",
    pain_title: "Does This Sound Familiar in Your Restaurant?",
    pain_sub: "Group checkout is slow, error-prone, and quietly limits your revenue.",
    how_title: "How It Works: From QR Scan to Paid Bill in Minutes.",
    how_step: "Step",
    benefits_title: "Why Your Restaurant Needs This",
    benefits_sub: "Designed to make group checkout simpler. Benefits will be validated during the pilot.",
    benefits_cta: "Join the Waitlist",
    benefits_note: "Proposed 6-month pilot · Terms to be agreed",
    audience_title: "Built for Venues That Love Great Service",
    cta_eyebrow: "Invite-only · Proposed 6-month pilot",
    cta_title: "Ready to transform checkout at your restaurant?",
    cta_body:
      "Join the waitlist to discuss eligibility and pilot terms with our team.",
    cta_btn: "Join the Waitlist",
    footer_tag: "The Future of Group Restaurant Payments.",
    footer_nav: "Navigate",
    footer_legal: "Legal",
    footer_contact: "Contact",
    footer_closing: "Built for restaurants. Powered by smart split payments.",
    footer_rights: "All rights reserved.",
    dlg_eyebrow: "Invite-Only Waitlist",
    dlg_title: "Join the Exclusive Waitlist",
    dlg_desc: "Tell us about your restaurant. We will contact you about the pilot.",
    dlg_restaurant: "Restaurant Name",
    dlg_email: "Email Address",
    dlg_phone: "Phone Number (Netherlands)",
    dlg_city: "City",
    dlg_submit: "Join the Exclusive Waitlist",
    dlg_submitting: "Submitting...",
    dlg_privacy: "We use your details to respond to your request.",
    dlg_success_title: "Application Received",
    dlg_success_body: "Your request has been received or was already on file. Our team will be in touch if appropriate.",
    dlg_close: "Close",
    err_restaurant: "Please enter your restaurant name",
    err_email: "Please enter a valid email",
    err_phone: "Please enter a valid Dutch phone number (e.g. +31 6 1234 5678)",
    err_city: "Please enter your city",
    nav_pricing: "Pricing",
    footer_pricing: "Pricing",
    price_eyebrow: "Transparent pricing",
    price_title: "Simple, transparent pricing.",
    price_lead:
      "A monthly platform fee plus a small fixed fee per transaction. Card fees are separate, passed through at cost, and depend on the card.",
    price_monthly_suffix: "per month, per venue",
    price_per_tx: "per transaction",
    price_incl_1: "Table-QR split-before-payment checkout (planned)",
    price_incl_2: "Unlimited tables & guests (planned)",
    price_incl_3: "Direct settlement (planned)",
    price_incl_4: "Onboarding support (planned)",
    price_fees_link: "Plus card fees — vary by card type & region",
    price_fee_split:
      "Illustrations assume the restaurant pays. Any other arrangement requires legal and payment-provider approval.",
    price_cta_note: "Proposed six-month pilot; any waivers and processing fees will be agreed in writing.",
    fees_eyebrow: "Card fees explained",
    fees_title: "What card fees look like.",
    fees_intro:
      "A card fee is what the payment networks charge to move money. We pay it on your behalf and pass it through at cost — it is never mixed into our own per-transaction fee. It changes with the card's type and where it was issued. Below is the fee per transaction, by type and region.",
    fees_split_note:
      "The estimates assume the restaurant pays the fees. No guest surcharge is promised.",
    fees_caption: "Indicative fee per transaction · EUR",
    fees_col_type: "Transaction type",
    fee_zone_nl: "NL domestic",
    fee_zone_eu: "EU (EEA)",
    fee_zone_intl: "Outside EU",
    fee_row_ideal: "iDEAL",
    fee_row_debit: "Debit card",
    fee_row_credit: "Credit card",
    fees_footnote: "Indicative online rates from the internal July 2026 model, not a binding offer. Actual provider fees and applicable tax may differ.",
    fees_back: "Back to pricing",
  },
  NL: {
    optional: "optioneel", privacy_link: "Privacybeleid", terms_link: "Websitevoorwaarden",
    err_preview: "De openbare wachtlijst is nog niet geopend. Probeer het later opnieuw.",
    err_validation: "Controleer je gegevens en probeer het opnieuw.", err_rate: "Te veel verzoeken. Probeer het later opnieuw.", err_server: "Verzenden is niet gelukt. Probeer het later opnieuw.",
    nav_home: "Home",
    nav_about: "Over Ons",
    nav_for_restaurants: "Voor Restaurants",
    nav_cta: "Meld je aan",
    nav_cta_short: "Aanmelden",
    nav_menu_open: "Menu openen",
    nav_menu_close: "Menu sluiten",
    nav_menu_title: "Sitenavigatie",
    hero_suffix: "Voor restaurants & cafés",
    hero_secondary: "Hoe het werkt",
    intro_title: "De toekomst van groepsbetalingen begint vóór het afrekenen.",
    intro_body:
      "Wij zijn niet zomaar een QR-betaaltool; wij zijn een toegewijd platform om de rekening vóór betaling te splitsen voor groepsdiners. Gasten scannen de tafel-QR, kiezen hun items, splitsen de rekening en betalen hun aandeel direct online.",
    intro_pill_1: "Scan tafel-QR",
    intro_pill_2: "Splitsen voor betaling",
    intro_pill_3: "Directe afhandeling",
    pain_title: "Komt dit bekend voor in jouw restaurant?",
    pain_sub: "Groepsafrekening is traag, foutgevoelig en beperkt stilletjes je omzet.",
    how_title: "Hoe het werkt: van QR-scan tot betaalde rekening in minuten.",
    how_step: "Stap",
    benefits_title: "Waarom jouw restaurant dit nodig heeft",
    benefits_sub: "Ontworpen om groepsbetalingen eenvoudiger te maken. Voordelen worden tijdens de pilot getoetst.",
    benefits_cta: "Meld je aan",
    benefits_note: "Voorgestelde pilot van 6 maanden · Voorwaarden in overleg",
    audience_title: "Gemaakt voor zaken die houden van goede service",
    cta_eyebrow: "Op uitnodiging · Voorgestelde pilot van 6 maanden",
    cta_title: "Klaar om het afrekenen in jouw restaurant te transformeren?",
    cta_body:
      "Meld je aan voor de wachtlijst om deelname en pilotvoorwaarden te bespreken.",
    cta_btn: "Meld je aan",
    footer_tag: "De toekomst van groepsbetalingen in restaurants.",
    footer_nav: "Navigeer",
    footer_legal: "Juridisch",
    footer_contact: "Contact",
    footer_closing: "Gebouwd voor restaurants. Aangedreven door slimme splitbetalingen.",
    footer_rights: "Alle rechten voorbehouden.",
    dlg_eyebrow: "Wachtlijst op uitnodiging",
    dlg_title: "Meld je aan voor de exclusieve wachtlijst",
    dlg_desc: "Vertel ons over je restaurant. We nemen contact op over de pilot.",
    dlg_restaurant: "Naam restaurant",
    dlg_email: "E-mailadres",
    dlg_phone: "Telefoonnummer (Nederland)",
    dlg_city: "Stad",
    dlg_submit: "Meld je aan",
    dlg_submitting: "Verzenden...",
    dlg_privacy: "We gebruiken je gegevens om op je aanvraag te reageren.",
    dlg_success_title: "Aanvraag ontvangen",
    dlg_success_body: "Je aanvraag is ontvangen of stond al geregistreerd. Ons team neemt indien passend contact op.",
    dlg_close: "Sluiten",
    err_restaurant: "Vul de naam van je restaurant in",
    err_email: "Vul een geldig e-mailadres in",
    err_phone: "Vul een geldig Nederlands telefoonnummer in (bijv. +31 6 1234 5678)",
    err_city: "Vul je stad in",
    nav_pricing: "Tarieven",
    footer_pricing: "Tarieven",
    price_eyebrow: "Transparante tarieven",
    price_title: "Eenvoudige, transparante tarieven.",
    price_lead:
      "Een maandelijks platformtarief plus een klein vast bedrag per transactie. Kaartkosten zijn apart, worden één-op-één doorberekend en hangen af van de kaart.",
    price_monthly_suffix: "per maand, per zaak",
    price_per_tx: "per transactie",
    price_incl_1: "Afrekenen via tafel-QR (gepland)",
    price_incl_2: "Onbeperkt tafels & gasten (gepland)",
    price_incl_3: "Directe afhandeling (gepland)",
    price_incl_4: "Begeleiding bij onboarding (gepland)",
    price_fees_link: "Plus kaartkosten — variëren per kaarttype & regio",
    price_fee_split:
      "De voorbeelden gaan uit van betaling door het restaurant. Andere regelingen vereisen juridische toetsing en goedkeuring van de betaaldienstverlener.",
    price_cta_note: "Voorgestelde pilot van zes maanden; vrijstellingen en verwerkingskosten worden schriftelijk afgesproken.",
    fees_eyebrow: "Kaartkosten uitgelegd",
    fees_title: "Hoe kaartkosten eruitzien.",
    fees_intro:
      "Een kaartkost is wat de betaalnetwerken rekenen om geld te verplaatsen. Wij betalen die namens jou en berekenen die één-op-één door — ze worden nooit vermengd met ons eigen tarief per transactie. De kosten veranderen met het type kaart en waar die is uitgegeven. Hieronder de kosten per transactie, per type en regio.",
    fees_split_note:
      "De schattingen gaan uit van betaling door het restaurant. Er wordt geen toeslag voor gasten beloofd.",
    fees_caption: "Indicatieve kosten per transactie · EUR",
    fees_col_type: "Transactietype",
    fee_zone_nl: "NL binnenland",
    fee_zone_eu: "EU (EER)",
    fee_zone_intl: "Buiten EU",
    fee_row_ideal: "iDEAL",
    fee_row_debit: "Betaalkaart",
    fee_row_credit: "Creditcard",
    fees_footnote: "Indicatieve online tarieven uit het interne model van juli 2026, geen bindend aanbod. Werkelijke kosten en belastingen kunnen afwijken.",
    fees_back: "Terug naar tarieven",
  },
};

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("EN");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("dongy-lang");
      if (stored === "EN" || stored === "NL") {
        setLangState(stored);
        document.documentElement.lang = stored.toLowerCase();
      }
    } catch {}
  }, []);
  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next.toLowerCase();
    try { window.localStorage.setItem("dongy-lang", next); } catch {}
  }, []);
  const t = useCallback((key: string) => DICT[lang][key] ?? DICT.EN[key] ?? key, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
