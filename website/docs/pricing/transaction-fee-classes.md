# Transaction fee classes (internal reference)

**Internal only.** This file documents which processing method reaches the card fee
for each transaction class, and what that fee costs us. The public pages
(`/pricing`, `/pricing/card-fees`) are deliberately method-agnostic and never
mention Stripe, iDEAL, or POS. This doc is the operational counterpart.

> Keep in sync with `lib/pricing.ts` **by hand** — there is no automated guard
> (accepted trade-off, see `plan-pricing.md`). When you change a fee here, change it
> in `lib/pricing.ts` too, and vice-versa.

## Cost model — two independent parts, never blended

A restaurant's total per transaction has two parts that must stay separate:

1. **DongyPay per-transaction constant** — `€0.10` (`BASE_PRICE.perTransaction`).
   Our revenue, earned on every transaction regardless of processing method.
2. **Card fee** — the actual processing cost we pay on the restaurant's behalf,
   passed through **at cost**. If iDEAL costs us €0.29, the public table says
   €0.29. The card fee is never subsidized from — or padded into — our €0.10.

On top of that sits the recurring **monthly platform fee**:
`€49 / month / venue` (`BASE_PRICE.monthly`).

## Who pays the fees — per-restaurant setting

The current public estimate assumes restaurant-paid fees. Other arrangements are unapproved and must be reviewed with legal counsel and the payment provider before being offered. Do not promise guest-paid card fees or relabel a prohibited surcharge.

## Card fee by transaction class → processing route

Fee is the **card fee** only (excludes the €0.10 DongyPay constant above). The
"Route via" column is the method behind the listed fee — this is the part the
public page hides. Figures are standard NL rates as of July 2026 (Stripe
standard pricing; no negotiated contract assumed).

| Transaction type | Zone         | Card fee (public) | Route via (internal)                        |
|------------------|--------------|-------------------|---------------------------------------------|
| iDEAL            | NL domestic  | €0.29             | iDEAL (online, Stripe standard rate)        |
| iDEAL            | EU (EEA)     | —                 | n/a (NL-only scheme)                        |
| iDEAL            | Outside EU   | —                 | n/a (NL-only scheme)                        |
| Debit card       | NL domestic  | 1.5% + €0.25      | Stripe (online, EEA card)                    |
| Debit card       | EU (EEA)     | 1.5% + €0.25      | Stripe (online, EEA card)                   |
| Debit card       | Outside EU   | 3.25% + €0.25     | Stripe (online, non-EEA card)               |
| Credit card      | NL domestic  | 1.5% + €0.25      | Stripe (online)                             |
| Credit card      | EU (EEA)     | 1.5% + €0.25      | Stripe (online)                             |
| Credit card      | Outside EU   | 3.25% + €0.25     | Stripe (online)                             |

Zones: **NL** = Netherlands domestic · **EU** = EEA · **Outside EU** = rest of world.

**POS-routed debit is a roadmap item, not a launched capability.** The €0.13 NL
debit rate assumes we hand the payment off to the restaurant's existing PIN
terminal via POS integration (typical all-in NL PIN rate, e.g. Worldline €0.13;
CCV ranges €0.056–€0.16 by bundle). Until that integration ships, NL debit
through the QR flow is processed online by Stripe at the EEA card rate
(1.5% + €0.25) — or the guest simply uses iDEAL, which is cheaper for everyone.
Do not advertise POS-routed debit as available before the integration exists. Public figures are indicative and require confirmation before launch.

The "Card fee (public)" column mirrors `PRICING_FEE_ROWS` in `lib/pricing.ts`.
The "Route via" column exists only here.
