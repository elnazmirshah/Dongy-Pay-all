// Pricing data for the /pricing and /pricing/card-fees pages.
//
// The price has TWO INDEPENDENT parts that must never be blended:
//   1. DongyPay's own charge (BASE_PRICE): a recurring monthly platform fee
//      plus a flat per-transaction fee. This is our revenue, earned on every
//      transaction regardless of how it is processed.
//   2. The CARD FEE (PRICING_FEE_ROWS): the processing cost we pay on the
//      restaurant's behalf, passed through AT COST. It is never subsidized
//      from — or padded into — our per-transaction fee. If a method costs us
//      €0.29, the table says €0.29.
// Total per transaction = BASE_PRICE.perTransaction + the card fee for that
// transaction's class. Who ultimately pays the fees (restaurant, guests, or
// split) is a per-restaurant setting, stated on the public pages.
//
//   transaction  ─┬─►  DongyPay per-transaction constant (BASE_PRICE.perTransaction)
//                 └─►  card fee  = f(card type, zone)   ← PRICING_FEE_ROWS (at cost)
//   plus, monthly: BASE_PRICE.monthly (recurring, per venue)
//
// The PUBLIC pages are method-agnostic: they never mention Stripe / iDEAL /
// POS. Which processing method reaches which card fee lives ONLY in the
// internal reference doc `docs/pricing/transaction-fee-classes.md`.
//
// Figures are the standard NL processing rates as of July 2026 (Stripe
// standard pricing; NL debit assumes online routing). Update here and
// in the internal doc together when contracts change. The types
// (Record<Zone, FeeCell>) guarantee every row covers all three zones at
// compile time.

export const ZONES = ["nl", "eu", "intl"] as const;
export type Zone = (typeof ZONES)[number];

/** DICT keys for each zone's column header (EN/NL via useLanguage). */
export const ZONE_LABEL_KEYS: Record<Zone, string> = {
  nl: "fee_zone_nl",
  eu: "fee_zone_eu",
  intl: "fee_zone_intl",
};

/** One exact fee per cell — e.g. "€0.29" or "1.5% + €0.25". Never a "from €X" range. */
export type FeeCell = { fee: string };

export type FeeRow = {
  id: string;
  /** DICT key for the transaction-type label. */
  labelKey: string;
  fees: Record<Zone, FeeCell>;
};

export const PRICING_FEE_ROWS: FeeRow[] = [
  {
    id: "ideal",
    labelKey: "fee_row_ideal",
    fees: { nl: { fee: "€0.29" }, eu: { fee: "—" }, intl: { fee: "—" } },
  },
  {
    id: "debit",
    labelKey: "fee_row_debit",
    fees: {
      nl: { fee: "1.5% + €0.25" },
      eu: { fee: "1.5% + €0.25" },
      intl: { fee: "3.25% + €0.25" },
    },
  },
  {
    id: "credit",
    labelKey: "fee_row_credit",
    fees: {
      nl: { fee: "1.5% + €0.25" },
      eu: { fee: "1.5% + €0.25" },
      intl: { fee: "3.25% + €0.25" },
    },
  },
];

export const BASE_PRICE = {
  /** Recurring monthly platform fee (the big anchor number). */
  monthly: "€49",
  /** Flat fee DongyPay takes on every transaction (secondary anchor line). */
  perTransaction: "€0.10",
  /** DICT keys for the "what's included" bullet list. */
  includeKeys: ["price_incl_1", "price_incl_2", "price_incl_3", "price_incl_4"],
} as const;
