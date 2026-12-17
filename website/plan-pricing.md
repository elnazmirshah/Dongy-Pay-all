# DongyPay — Pricing Page Implementation Plan

Add a pricing surface to the DongyPay marketing site, modeled on tebi.com/pricing:
a **base-price page** plus a linked **card-fees explainer**. This is marketing content,
NOT a payment integration — no Stripe/iDEAL/POS is wired. Design doc:
`~/.gstack/projects/mohiz-dongypay/mohsen-add-pricing-page-design-20260702-212335.md`.

## Locked decisions (from /plan-eng-review)

| # | Decision | Choice |
|---|----------|--------|
| D1 | Public table vs internal doc sync | **Two independent hand-maintained files, no guard.** Drift accepted. |
| D2 | Transaction-type rows | **3 rows: iDEAL, debit card, credit card** (expand later) |
| — | Zones | **NL domestic / EU (EEA) / outside EU** (fixed) |
| D3 | Nav section-anchor bug | **Fix globally** in shared Nav: `#about`→`/#about`, `#how`→`/#how` (repairs privacy/terms too) |
| D4 | Test coverage | **Typecheck + lint only.** No test runner, no QA-checklist additions. |
| D5 | Drift-guard TODO | **Not tracked** |
| D6 | Outside voice | **Skipped** |

## Architecture

```
                    ┌────────────────────────────────────────────┐
                    │  lib/pricing.ts  (typed, single import src)  │
                    │   • BASE_PRICE   { monthly, perTransaction,   │
                    │                    interval, includes[] }      │
                    │   • PRICING_FEE_ROWS: FeeRow[]  (3 rows)      │
                    │       FeeRow = { type, fees: Record<Zone,…> }│
                    │       Zone = "nl" | "eu" | "intl"            │
                    └───────────────┬───────────────┬─────────────┘
                                    │               │
                 BASE_PRICE ┌───────▼──────┐  ┌─────▼──────────────────┐
                            │ /pricing     │  │ /pricing/card-fees     │
                            │ base price   │  │ explainer + fee table  │  ← method-AGNOSTIC
                            │ + waitlist CTA│ │ map(PRICING_FEE_ROWS)  │
                            │ + link ──────►│  │ 3 rows × 3 zones       │
                            └──────────────┘  └────────────────────────┘
                                    ▲               ▲
              DICT (EN/NL) ─────────┴───────────────┘   labels/copy/column headers

   docs/pricing/transaction-fee-classes.md   (INTERNAL, committed, NOT imported by code)
     same matrix + extra column: which method (Stripe/iDEAL/POS) reaches that exact fee.
     Hand-kept in sync with lib/pricing.ts.  ← drift risk accepted (D1/D5)
```

Route template is copied verbatim from `app/privacy/page.tsx` (`Nav` + `main` + `Footer`,
server components, fully static/SSG).

## Tasks

### P1 — `lib/pricing.ts` (typed data module)
- `export const ZONES = ["nl","eu","intl"] as const; export type Zone = typeof ZONES[number]`
- `type FeeCell = { fee: string }` — one EXACT fee per cell (e.g. `"€0.29"` or `"1.2%"`),
  NOT a "from €X" range. User decision: a floor number makes the user do the math and
  trust an unseen minimum; show the concrete figure instead. Placeholder values OK.
- `type FeeRow = { id: string; labelKey: string; fees: Record<Zone, FeeCell> }`
- `export const PRICING_FEE_ROWS: FeeRow[]` — 3 rows: `ideal`, `debit`, `credit`.
  `Record<Zone, FeeCell>` compile-enforces all three zones per row.
- `export const BASE_PRICE` — DongyPay's own charge has TWO fixed parts:
  `{ monthly: string; perTransaction: string; interval; includes: string[] }`.
  Total a restaurant pays per transaction = `perTransaction` constant + the card fee.
  The monthly platform fee is separate/recurring. Exact euro numbers are
  business-owned; placeholders are fine.
- Add an ASCII comment block documenting the Zone axis and that fees are placeholders.

### P2 — `docs/pricing/transaction-fee-classes.md` (internal reference)
- Markdown table: transaction type × zone × **exact fee** × **processing method**
  (Stripe / iDEAL / POS) that reaches that fee. This is the column the public page
  hides. Committed, internal, not routed, not imported by code.
- Header note: "Keep in sync with `lib/pricing.ts` by hand — no automated guard (accepted)."

### P3 — DICT copy keys (`components/landing/LanguageContext.tsx`)
- Add EN + NL keys for: nav/footer `Pricing` link, page titles, base-price section copy,
  card-fees intro/explainer paragraphs, table column headers (`NL / EU / Outside EU`),
  row labels (`iDEAL / Debit card / Credit card`), "minimum available fee" disclaimer,
  and a link label from `/pricing` → `/pricing/card-fees`.
- **EN + NL parity mandatory** (site-wide rule). `t()` already falls back EN→key if a key
  is missing, so a forgotten NL key degrades to English, not a crash.

### P4 — `app/pricing/page.tsx` (base-price page)
- Copy privacy/terms template. Render `BASE_PRICE`, method-agnostic copy, `btn-premium`
  waitlist CTA via a small client wrapper calling `useWaitlist().open` (server page can't
  call the hook directly — mirror how the landing CTAs mount).
- Prominent link to `/pricing/card-fees`.

### P5 — `app/pricing/card-fees/page.tsx` (explainer + table)
- Copy template. Explainer copy (tebi-style: what a card fee is, why region matters, why
  "minimum available" is honest framing). Render the fee table by mapping
  `PRICING_FEE_ROWS` × `ZONES`, styled with existing tokens. No method names anywhere.

### P6 — Nav + Footer link + anchor fix
- `Nav.tsx`: add `{ href: "/pricing", label: t("nav_pricing") }` to center links; change
  the two section anchors to `/#about`, `/#how` (D3 global fix).
- `Footer.tsx`: add `Pricing` (`/pricing`) to the Navigate column; if it also uses bare
  `#about`/`#how`, apply the same `/#…` fix for consistency.

## Failure modes

| Codepath | Realistic failure | Test? | Handled? | User sees |
|----------|-------------------|-------|----------|-----------|
| `lib/pricing.ts` fee value | Fee edited in code but stale vs internal doc (or vice-versa) | No | No | **Silently wrong public price.** ACCEPTED RISK (D1/D5) |
| Missing NL DICT key | Translator/dev forgets a key | No | Yes — `t()` falls back EN→key | English text in NL mode (graceful) |
| Zone missing from a row | Typo drops a zone | **Yes — compile error** | Yes (types) | Build fails before ship |
| Nav `/#about` fix | Homepage smooth-scroll regresses | No | n/a | Manual check at implementation |

**Critical gap (flagged honestly):** the fee-drift path is untested + unguarded + silent.
Per review protocol that's a critical gap — but it is an **explicit, twice-confirmed user
decision** (D1=C, D5=B), not an oversight. Documented in P2's header note.

## What already exists (reuse)

- `app/privacy/page.tsx`, `app/terms/page.tsx` — exact route template. **Reused.**
- `useWaitlist().open` + globally-mounted `WaitlistDialog` — CTA. **Reused, no new form/DB.**
- `DICT` + `useLanguage().t` — i18n. **Reused (extended).**
- `globals.css` tokens, `btn-premium`, `glass-card`, shadcn primitives — styling. **Reused.**
- `Nav.tsx`, `Footer.tsx` — shared chrome. **Extended (link + anchor fix).**

Nothing is rebuilt that already exists.

## NOT in scope

- Live payment processing (Stripe/iDEAL/POS integration) — content only.
- Finalizing exact euro amounts — data module renders whatever values are supplied.
- Consumer-vs-commercial card split — 3 zones only; deferred.
- Pricing calculator / interactive estimator — static tables only.
- Currency switching / non-EUR display — EUR only.
- Automated drift guard between the two fee files — explicitly declined (D1/D5).
- Any test runner (vitest/jest) or QA-checklist additions — declined (D4).

## Parallelization

| Step | Modules touched | Depends on |
|------|-----------------|-----------|
| P1 lib/pricing.ts | `lib/` | — |
| P2 internal doc | `docs/` | — (mirror P1 by hand) |
| P3 DICT | `components/landing/` | — |
| P4 /pricing | `app/pricing/` | P1, P3 |
| P5 /pricing/card-fees | `app/pricing/` | P1, P3 |
| P6 Nav+Footer | `components/landing/` | P3 |

- **Lane A:** P1 → (P4, P5)  — pages need the data module.
- **Lane B:** P3 → P6  — link/label copy, shared components. P3 also unblocks P4/P5.
- **Lane C:** P2 — independent (internal doc), can run anytime.

Conflict flag: P3 and P6 both touch `components/landing/` — sequence them (P3 then P6) to
avoid a merge conflict in the same directory. P4/P5 share `app/pricing/` — same lane,
sequential. Given the total size (~7 files), sequential P1→P3→P4/P5→P6 with P2 whenever is
simplest; parallelization upside is marginal here.

## Design specification (from /plan-design-review)

Calibrated against `DESIGN.md` (Inter, emerald tokens, `glass-card`, `btn-premium`,
`text-gradient-emerald`, `py-24 md:py-32`, `max-w-3xl` headings). Audience: restaurant
operators. Both pages use the `Nav` + `main` + `Footer` shell.

### Cost model (what the page communicates)
A restaurant's cost has three parts: **(1) monthly platform fee**, **(2) a flat
per-transaction fee DongyPay charges** (e.g. €0.10 each), **(3) the card fee** (varies by
card type/zone, processing-method-dependent — shown on the card-fees page). Total per
transaction = per-transaction constant + card fee; the monthly fee is recurring on top.

### `/pricing` — base-price page
- **Single visual anchor (DD1, revised):** the base price card is still the one hero, but
  it now carries BOTH DongyPay charges. Large `text-gradient-emerald` **monthly** number +
  "per month, per venue" as the primary figure; directly beneath, a clear secondary line
  **"+ €0.10 per transaction"** (same card, smaller weight) so both DongyPay charges read
  as one unit. Everything else is quieter and below.
- Order: eyebrow pill → emerald-gradient H2 ("Simple, transparent pricing") → one
  supporting sentence naming both parts (monthly + per-transaction) → **base-price
  glass-card (anchor: monthly big + per-transaction line)** → quiet "what's included"
  bulleted list → slim "Plus card fees, vary by card type & region →" link to
  `/pricing/card-fees` → `btn-premium` "Join the Waitlist" CTA (opens existing modal).
- Method-agnostic copy. No Stripe/iDEAL/POS names.

### `/pricing/card-fees` — explainer + fee table
- Order: eyebrow → H2 → explainer copy (`max-w-2xl`: what a card fee is, why region
  matters) → **fee table** → footnote caveat → back-link to `/pricing`.
- **Desktop (`md+`):** semantic `<table>`. Columns = NL domestic / EU (EEA) / Outside EU
  as `<th scope="col">`; rows = iDEAL / Debit card / Credit card as `<th scope="row">`.
  Cells use `tabular-nums`, `text-muted-foreground`, and show ONE exact fee each
  (e.g. `€0.29`, `1.9%`) — no "from €X" prefix (user decision: a floor number isn't
  helpful; show the concrete figure). Column header reads **"Fee per transaction"**.
  Wrap in a `glass-card`/`border-border` container; row hover `bg-secondary/60`.
  NOT a card mosaic, NOT a 3-tier pricing grid.
- **Mobile (`<md`) (DD2):** restructure into **one stacked `glass-card` per transaction
  type**; inside each, the 3 zone fees as `label : value` rows. No horizontal scroll, no
  shrunk table, no tiny text. Same source data (`PRICING_FEE_ROWS`), two render paths.
- **Exact fees, not ranges (DD3, revised):** each cell shows one concrete fee, so the
  page states what the user actually pays rather than a "from €X" floor they must guess
  above. Keep a small footnote only for genuine conditions (e.g. "fees exclude VAT" /
  "per successful transaction") — not a "minimum" disclaimer, since there's no floor
  framing anymore. Removes the earlier footnote-trust risk.

### Slop avoidance (Pass 4)
Single base price (not 3 tiers), real semantic table (not card grid), no
icons-in-colored-circles, no purple — emerald token system only.

### Accessibility (Pass 6)
- Semantic `<table>` with `scope` on all `<th>`; mobile cards use real headings/labels so
  screen readers still get "iDEAL → NL → €x".
- Link/CTA touch targets ≥44px; body text ≥16px; token colors already meet ≥4.5:1 contrast.

### Chosen composition — Direction A "Quiet Anchor" (from /design-shotgun)
Approved via HTML wireframe (AI image gen was blocked by OpenAI org verification).
Wireframe: `~/.gstack/projects/mohiz-dongypay/designs/pricing-wireframe-20260702/pricing-wireframe.html`
- `/pricing`: near-empty section, single emerald radial glow top-center, one centered
  `glass-card` holding the price as the sole anchor. Everything (eyebrow → gradient H2 →
  lead → price card → inclusions → card-fees link → CTA → pilot note) stacks centered,
  `max-w-3xl`. Premium-minimal, tebi-like. NOT the gradient-band or two-column variants.
- `/pricing/card-fees`: centered explainer copy (`max-w-2xl`), then the fee table inside a
  `glass-card` container with right-aligned `tabular-nums` cells and row-hover
  `bg-secondary/60`; footnote caveat below; centered "← Back to pricing" link.
- Numbers in the wireframe are PLACEHOLDERS; real values come from `lib/pricing.ts`.

### Design scores (initial → final)
IA 4→9 · States 8→8 · Journey/Trust 5→6 (footnote choice caps it) · Slop 7→9 ·
Design-System 8→9 · Responsive/a11y 3→9. **Overall 3/10 → 8/10.**

### NOT in scope (design)
- Interactive fee calculator / hover tooltips per cell — static tables only.
- Per-cell "why" explainer expansion — the intro copy covers it.
- Visible above-table caveat — deferred to the footnote (D4=B), revisit if complaints.

## GSTACK REVIEW REPORT

| Review | Trigger | Why | Runs | Status | Findings |
|--------|---------|-----|------|--------|----------|
| CEO Review | `/plan-ceo-review` | Scope & strategy | 0 | — | not run |
| Codex Review | `/codex review` | Independent 2nd opinion | 0 | — | skipped |
| Eng Review | `/plan-eng-review` | Architecture & tests (required) | 1 | CLEAR (PLAN) | 4 issues, all resolved; 1 accepted critical gap |
| Design Review | `/plan-design-review` | UI/UX gaps | 1 | CLEAR (PLAN) | score 3/10 → 8/10, 3 decisions |
| DX Review | `/plan-devex-review` | Developer experience gaps | 0 | — | n/a (no dev surface) |

- **UNRESOLVED:** 0 — every eng (D1–D6) and design (DD1–DD3) decision was answered.
- **CRITICAL GAP:** 1 — fee-drift path (untested/unguarded/silent), accepted by explicit user decision.
- **DESIGN NOTE:** fee cells show EXACT numbers (not "from €X") per user follow-up; the
  earlier footnote/minimum-fee trust risk is removed.
- **VERDICT:** ENG + DESIGN CLEARED — ready to implement.

## FEASIBILITY NOTE — final pricing-model decision (2026-07-03)

Outcome of the feasibility review against tebi.com/pricing and real NL PSP rates
(Stripe, Mollie, MultiSafepay, Adyen, CCV/Worldline). This supersedes the original
placeholder fees; `lib/pricing.ts` and `docs/pricing/transaction-fee-classes.md`
now carry the corrected numbers.

### The model (locked)

Two **independent, never-blended** parts:

1. **DongyPay revenue** — €49/month/venue + €0.10 per transaction, earned on every
   transaction regardless of processing method.
2. **Card fee** — the actual processing cost paid on the restaurant's behalf,
   passed through **at cost**, exactly as invoiced by the processor. Never
   subsidized from, or padded into, the €0.10. If iDEAL costs €0.29, the public
   table says €0.29.

Plus a per-restaurant **fee-split setting** (stated on both public pages): the
restaurant covers the per-transaction costs, splits them with guests, or passes
them to guests entirely.

### Feasibility verdict per fee row

| Row | Published | Verdict |
|-----|-----------|---------|
| iDEAL NL | €0.29 | **Feasible day one.** Stripe standard = MultiSafepay = €0.29; Mollie €0.32. Within ~€0.04 of the true no-volume floor; below €0.25 requires a direct bank contract or negotiated volume. |
| Debit NL | €0.13 | **Feasible only via POS routing — a roadmap item.** €0.13 is a typical all-in NL PIN-terminal rate (Worldline €0.13; CCV €0.056–€0.16) on the restaurant's *own* acquiring contract; we neither pay nor control it. Until the POS hand-off integration ships, a debit card through the QR flow costs the online EEA rate (1.5% + €0.25) — or the guest uses iDEAL. Do not market POS-routed debit as available before it exists. |
| Cards EEA | 1.5% + €0.25 | **Feasible day one — this IS the early-stage floor.** Stripe standard; Mollie is dearer (~1.8% + €0.25); Adyen IC++ (~1% all-in) is cheaper but gated by a ~€1k/month minimum invoice and volume expectations. |
| Cards non-EEA | 3.25% + €0.25 | **Feasible day one** (Stripe standard non-EEA rate). |

**Rejected:** the original placeholder rates (iDEAL €0.20, NL debit €0.05 in the QR
flow, credit 0.3%) were below acquirable cost for a startup without its own acquiring
stack — EEA consumer-credit interchange alone is 0.3% before scheme fees and acquirer
margin. Tebi can price at ~interchange (0.25% + €0.05) because it is run by Adyen's
co-founder with $60M+ raised and near-owned acquiring economics, monetized through
SaaS. That position is not replicable early; matching it means paying to process
every transaction.

### Why our page is simpler than Tebi's (intentional)

Tebi prices a whole bundle (POS, KDS, reservations, inventory, e-com, Tap to Pay,
hardware) with revenue-scaled SaaS, so its page must enumerate channels and modules.
DongyPay is one product with one flow; one plan + one at-cost fee table is the right
shape. Copy Tebi's *completeness* (every card class priced somewhere), not its
option count.

### Open risks / next decisions (not blockers for the marketing page)

1. **Stripe Connect architecture (biggest cost unknown).** Express/Custom connected
   accounts add platform fees the public table does not show: approx. $2 per monthly
   active account + 0.25% + fixed fee per payout. At €20k/month per venue, the payout
   fee alone (approx. €50/month) consumes the entire €49 platform fee. Standard
   connected accounts + direct charges avoid these fees. Must be decided before
   paid onboarding.
2. **Split-payment fee multiplication.** Split-before-payment turns one bill into
   N transactions; fixed fees multiply (€100 split 5 ways via iDEAL = 5 ×
   (€0.10 + €0.29) = €1.95 ≈ 2% effective, vs one €0.13 PIN payment today). Our
   Stripe costs multiply identically. The pricing page does not yet answer "is the
   fee per payment or per table?" — decide and publish before pilot conversion.
3. **PSD2 surcharge restriction.** Consumer cards under the EU interchange caps may
   not be surcharged. The "guests pay / split" options must be structured (and
   legally reviewed) as a platform **service fee**, not a card surcharge.
4. **Missing card classes.** Commercial/business cards (uncapped interchange) and
   Amex fit no current row; a corporate card at the consumer rate erodes margin.
   Deferred by D2 (3 rows) — revisit before volume.
5. **Refunds & chargebacks.** Processor keeps fees on refunds; chargebacks cost
   ~€20 each. Not in the public table; account for them in unit economics.

**DECISION:** ship the corrected at-cost pass-through table (real Stripe-standard /
POS rates, July 2026) with the fee-split choice stated publicly. Do not publish
subsidized rates; compete on the split-payment experience and transparent
pass-through, not on beating Tebi's card fees. Revisit rates when volume unlocks
negotiated pricing (Stripe custom from roughly €50–100k/month processed).
