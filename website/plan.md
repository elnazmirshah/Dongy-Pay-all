# DongyPay — Implementation Plan

Build a one-page DongyPay landing site from scratch per `DESIGN.md` and the design handoff under `.context/dongy-handoff/`. The repo currently contains only `DESIGN.md`.

Tasks are ordered for sequential execution. Use the **task IDs (T1–T29)** to reference each step (e.g. "implement T9" → build the Hero).

## Reference materials

- `DESIGN.md` — source of truth for tokens, copy, layout, behavior, build & deploy.
- `.context/dongy-handoff/dongy/project/handoff/components/brand/Brand.tsx` — drop-in brand component (used in T3).
- `.context/dongy-handoff/dongy/project/handoff/public/brand/*.svg` — SVG sources (used in T3).
- `.context/dongy-handoff/dongy/project/app.jsx` — prototype with the full EN/NL `DICT` to copy (used in T5).
- `.context/dongy-handoff/dongy/project/styles.css`, `phone-mocks.jsx`, `icons.jsx` — visual references for sections / mocks.

## Execution order

| Phase | Tasks | Notes |
|---|---|---|
| Foundation | T1 → T7 | Sequential — later tasks import from earlier ones. |
| Sections | T8 → T17 | Once T1–T7 are done, T8–T17 can be built in parallel. |
| Waitlist | T18 → T20 | T19 depends on T20 (table exists) and T18 (UI calls action). |
| Wiring & SEO | T21 → T25 | T21 depends on T8–T18. |
| Build & deploy | T26 → T28 | Requires T1 (`output: "standalone"`) and T25 (env). |
| QA | T29 | Last. |

---

## Foundation

### T1 — Scaffold Next.js 15 + Bun + TS + Tailwind v4
Initialize Next.js 15 App Router, React 19, TypeScript. Use Bun (`bun.lockb`, `bunfig.toml`). Flat layout — no `src/`. Add:
- `postcss.config.mjs` (`@tailwindcss/postcss` only)
- `tsconfig.json` with `@/*` alias to project root
- `next.config.ts` with `output: "standalone"`
- `package.json` scripts: `dev`, `build`, `start`, `lint`, `typecheck`
- `.gitignore`, `.dockerignore`

Install: `next`, `react`, `react-dom`, `typescript`, `tailwindcss`, `@tailwindcss/postcss`, `tw-animate-css`, `motion`, `lucide-react`, `react-hook-form`, `zod`, `@hookform/resolvers`, `@supabase/supabase-js`, `clsx`, `tailwind-merge`.

Spec reference: `DESIGN.md` — *Stack & Build*, *File layout*.

### T2 — `app/globals.css` (tokens + `@theme inline` + utilities)
Copy the complete CSS block from `DESIGN.md` *Core Visual Language* verbatim. Must include:
- `@import "tailwindcss"` + `tw-animate-css`
- `@custom-variant dark (&:is(.dark *))`
- Full `@theme inline { ... }` mapping every `--color-*` to its `--variable`
- `:root` and `.dark` token blocks — both must define **all** the same names including `--popover` / `--popover-foreground` and `--destructive` / `--destructive-foreground`
- Gradients, shadows, `--radius: 0.875rem`
- `@layer base` and `@layer utilities` (`.text-gradient`, `.text-gradient-emerald`, `.glass-card`, `.btn-premium`, `.radial-blur`, `.h-snap`)

### T3 — Brand assets + `components/brand/Brand.tsx`
Copy `Brand.tsx` from the handoff to `components/brand/Brand.tsx`. Copy SVGs to `public/brand/`. Write `public/favicon.svg` using the inline SVG from the handoff README. Add `--brand-wedge: #4bb145` (light) / `#58c952` (dark) into `globals.css`.

### T4 — shadcn primitives + `lib/utils.ts`
- Write `lib/utils.ts` with `cn(...inputs) = twMerge(clsx(inputs))`
- Create `components.json` with RSC flag and aliases (`@/components`, `@/lib/utils`, `@/components/ui`)
- Run `bunx shadcn@latest add dialog button input label`
- Verify generated components import from `@/lib/utils`

### T5 — Three contexts (`components/landing/{Theme,Language,Waitlist}Context.tsx`)
All `"use client"`.

- **ThemeContext**: `theme: "light"|"dark"`, `{ theme, setTheme, toggle }`. Init from `localStorage["dongy-theme"]`, fall back to `matchMedia("(prefers-color-scheme: dark)")`. On change, toggle `.dark` on `document.documentElement` and write `localStorage`.
- **LanguageContext**: `lang: "EN"|"NL"`, `t(key)` lookup. Copy the full `DICT` (EN + NL) from `.context/dongy-handoff/dongy/project/app.jsx`. Init from `localStorage["dongy-lang"]`, default `"EN"`.
- **WaitlistContext**: `isOpen: boolean`, exposes `{ open }`. Renders `<WaitlistDialog open={isOpen} onOpenChange={setIsOpen} />` once as sibling of `{children}` so the modal is mounted exactly once globally.

### T6 — `app/_providers.tsx`
`"use client"`. Nest providers in this exact order, outermost first:
```
<ThemeProvider>
  <LanguageProvider>
    <WaitlistProvider>{children}</WaitlistProvider>
  </LanguageProvider>
</ThemeProvider>
```

### T7 — `app/layout.tsx` (Server Component)
- Load Inter via `next/font/google`
- `<html lang="en">` + body with Inter variable
- Mount `<Providers>{children}</Providers>`
- Inline pre-hydration `<script>` in `<head>` that reads `localStorage["dongy-theme"]` (or `matchMedia`) and sets `.dark` on `<html>` before paint — exact snippet from `DESIGN.md` → *ThemeProvider → Hydration safety*
- Export the full `metadata` object from `DESIGN.md` → *Expanded metadata export* (`metadataBase`, title, description, openGraph, twitter, icons, `alternates.canonical`)

---

## Sections (T8–T17 can run in parallel after T7)

### T8 — `Nav.tsx`
Sticky `top-0 z-50`. Height transitions: `h-20` at top → `h-16` after `scrollY > 24` (passive scroll listener). Background: transparent + `text-white` over hero → `bg-background/85 backdrop-blur saturate-150 border-b border-border text-foreground` when scrolled.

- Left: `<BrandLogotype size={28} />` linking to `/`
- Center (`md+`): Home (`/`), About Us (`#about`), For Restaurants (`#how`), For Customers (`#benefits`) — `text-sm font-medium`, `gap-8`
- Right: EN/NL segmented pill, theme toggle (Sun/Moon, circular), `Join the Waitlist` pill button (`btn-premium`, `ArrowRight`). Mobile shows `Join`.

### T9 — `Hero.tsx`
- `min-h-[640px] md:min-h-[720px]`, content vertically centered, `max-w-3xl`
- Three overlapping `<img>` with opacity crossfade; 6-second interval, long ease-out
- Slides: `/hero-slide-1.jpg`, `/hero-slide-2.jpg`, `/hero-slide-3.jpg`
- Dark overlay: `linear-gradient(115deg, rgba(4,21,13,0.78), rgba(6,30,20,0.6), rgba(0,0,0,0.55))`
- Emerald `radial-blur` decorative layer
- Glassy `Sparkles` eyebrow pill, H1 `text-4xl md:text-6xl lg:text-[68px] font-semibold leading-[1.05] tracking-tight` white
- Re-animate text on slide change (motion `key={slideIndex}`, opacity + y)
- Primary CTA opens waitlist (gradient pill + `ArrowRight`); secondary CTA is a translucent white pill linking to `#how` ("See how it works")
- Slider dots and circular prev/next buttons with `aria-label`
- Three-slide copy: `Smart Checkout`, `Faster Service`, `More Revenue` verbatim from `DESIGN.md` → *Hero*

### T10 — `Intro.tsx` (`id="about"`)
- `py-24 md:py-28`, centered
- H2 with `text-gradient` class
- One body paragraph
- Three rounded proof pills with lucide icons (`QrCode`, `SplitSquareHorizontal`, `Wallet`): `Scan table QR`, `Split before payment`, `Direct settlement`
- Motion entrance: opacity 0→1, y 16→0, `0.5s–0.7s`, `viewport={{ once: true, margin: "-60px" }}`, stagger `i * 0.08`

### T11 — `PainPoints.tsx`
**Theme-independent — must look identical light/dark.** Use literal colors, NOT theme tokens.

- Background literal `#061E14`, `py-20` literal
- Two `aria-hidden` radial emerald glow blobs (~400×400, opacity 0.3–0.4, `blur(80px)`, positioned `-left-32 top-10` and `-right-32 bottom-10`) using `color-mix(in oklab, var(--primary-glow) 60%, transparent)`
- 56×56 white grid texture at opacity `0.06` via linear-gradient backgrounds
- Five cards: `rgba(255,255,255,0.05)` bg, `1px rgba(255,255,255,0.1)` border, `backdrop-blur-md`, `rounded-2xl`, `p-7`
- Top edge 1px gradient: `linear-gradient(90deg, transparent, color-mix(in oklab, var(--primary-glow) 80%, transparent), transparent)`
- Icon block 48×48 `rounded-xl`, icon 20px `strokeWidth={1.6}`
- Title white, body `rgba(255,255,255,0.7)`
- Cards: The Queue, Wasted Time, Occupied Tables, Lost Revenue, Missed Tips
- Mobile: `.h-snap` row, card `minWidth: 80%`, `scroll-snap-align: center`
- Desktop: `md:grid-cols-2 lg:grid-cols-3`

### T12 — `HowItWorks.tsx` (`id="how"`)
- `bg-secondary/60`, top/bottom `border-border/60`, `py-24 md:py-32`
- Four cards: 01 Scan, 02 View the Bill, 03 Select & Tip, 04 Pay Directly
- Each card has an `aspect-[4/5]` media area on top with `bg-gradient-to-br from-accent/40 via-background to-accent/60`
- Top-left step pill: `rounded-full bg-background/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary` reading `Step 01`–`Step 04`
- Inside media area: centered phone mockup (T13)
- Card body: `text-xl font-semibold` title + `text-sm leading-relaxed text-muted-foreground`
- Below cards: centered `btn-premium` CTA → opens waitlist (`Join the Waitlist`)
- Grid: mobile `.h-snap` 78%, `sm` 2, `md` 2, `lg` 4

### T13 — `PhoneFrame` + `ScanMock` / `BillMock` / `SplitMock` / `PayMock`
**Pure React/Tailwind — no image assets.**

`PhoneFrame`:
- Outer: `w-[150px] rounded-[1.4rem] border border-foreground/10 bg-foreground p-1.5 shadow-xl`
- Inner: `rounded-[1.05rem] bg-background overflow-hidden`
- Status bar: `flex items-center justify-between px-3 py-1.5 text-[8px] font-medium text-foreground/70` — `9:41`, pill notch (`h-0.5 w-6 rounded-full bg-foreground/20`), `100%`

`ScanMock`:
- Eyebrow label "Table 14" (`text-[8px] uppercase tracking-widest text-primary`)
- 96×96 dark square (`h-24 w-24 rounded-xl bg-foreground/95`) with centered `QrCode` icon (`h-16 w-16 text-background`, `strokeWidth={1.5}`)
- Captions: `Scan to open your bill`, `No app required`

`BillMock`:
- Header: `Receipt` icon + `Live Bill`
- Rows (`rounded-md bg-secondary/70 px-2 py-1 text-[9px]`): Risotto/€24.50, Burrata/€14.00, Ribeye/€38.00, House Red/€9.50 — prices `tabular-nums text-muted-foreground`
- Footer: `border-t border-border pt-1.5 text-[9px] font-semibold` — Total / €86.00

`SplitMock`:
- Header: `SplitSquareHorizontal` + `Your items`
- Same four items with checkboxes. Mine = Risotto, Burrata, House Red (`border-primary/30 bg-accent/60`, filled checkbox + white `Check`). Not mine = Ribeye (`border-border bg-card`, `text-muted-foreground`, empty checkbox)
- Bottom pill: `+ Add 10% tip` (`rounded-md bg-primary/10 px-2 py-1 text-[8px] text-primary`)

`PayMock`:
- Header: `CreditCard` + `Pay your share`
- Inverted dark card (`rounded-lg bg-foreground p-2.5 text-background`): eyebrow `Your share`, amount `€48.00` (`text-xl font-semibold tabular-nums`), Pay button (`rounded-full bg-primary-glow py-1 text-center text-[9px] font-semibold`)
- Confirmation: `rounded-md bg-accent/60 px-2 py-1.5 text-[8px] text-primary` + `Check` icon + `Table auto-closed when paid`

### T14 — `Benefits.tsx` (`id="benefits"`)
- `py-24 md:py-32`, subtle emerald `radial-blur`
- Five glass stat cards. Stat: `text-5xl md:text-6xl font-bold text-gradient-emerald`. Hover `hover:-translate-y-1.5 hover:shadow-xl`
  - `12 min` Saved Per Table
  - `40%` Less Staff Time Wasted
  - `↑ Tips` Boost Your Staff Tips
  - `0` Zero Unpaid Items
  - `★★★★★` A Better Experience
- Below cards: centered `btn-premium` CTA `Request Early Access` (opens waitlist) + note `6-month free pilot · Onboarding within 48 hours`
- Mobile `.h-snap` 80%, `sm` 2, `lg` 3

### T15 — `TargetAudience.tsx`
- `py-24 md:py-32`
- Four cards: Casual Dining, Cafés & Bars, Tourist-Heavy Restaurants, Restaurant Groups
- Icon block (`h-11 w-11 rounded-xl`) + title + body
- Thin gradient top rule (1px, primary palette) on each card
- Mobile `.h-snap` 78%, `sm`/`md` 2, `lg` 4

### T16 — `CtaBanner.tsx`
- `py-20 md:py-28`
- Outer panel `rounded-[2rem]` with `background: var(--gradient-emerald)`, white text
- `md:grid-cols-[1.4fr_1fr]` — copy left, CTA right; mobile single column
- Uppercase eyebrow pill: `Invite-Only · 6-Month Free Pilot`
- White button with deep green text: `Join the Waitlist` (opens waitlist)

### T17 — `Footer.tsx`
- `bg-background`, subtle top border, optional emerald `radial-blur`
- `md:grid-cols-[1.4fr_1fr_1fr_1fr]`
- Col 1: `<BrandLogotype size={32} tagline />`, footer tagline, three circular 36×36 social buttons in order **LinkedIn, Instagram, Twitter** — hover lifts + turns emerald, each with `aria-label`
- Col 2 *Navigate*: Home (`/`), About Us (`#about`), For Restaurants (`#how`), For Customers (`#benefits`)
- Col 3 *Legal*: Privacy Policy (`/privacy`), Terms of Service (`/terms`)
- Col 4 *Contact*: `hello@dongypay.com` (mailto link), `Rotterdam, Netherlands` (plain text)
- Copyright row: `© {new Date().getFullYear()} Dongy. All rights reserved.`
- Below copyright on a separate line: `Built for restaurants. Powered by smart split payments.`

---

## Waitlist

### T18 — `WaitlistDialog.tsx`
- shadcn `Dialog`; header with light emerald accent + eyebrow pill `Invite-Only Waitlist`
- Title: `Join the Exclusive Waitlist`, description: `Currently invite-only. Our team will contact you within 48 hours.`
- Three fields with `Label` + `Input`: Restaurant Name, Email Address, City
- `react-hook-form` + `zodResolver` matching the server schema (T19); `locale` from `useLanguage()`
- Validation messages render in `text-destructive`
- Submit calls `submitWaitlist` (T19). While pending, disable button and show `Submitting...`
- Switch on the discriminated `SubmitResult`:
  - `{ ok: true }` or `{ ok: false, reason: "duplicate" }` → success state (Check icon, `Application Received`, `Our onboarding team will review your POS compatibility within 48 hours.`, `Close` button) — duplicate intentionally shows success to avoid enumeration leak
  - `{ ok: false, reason: "validation" }` → form-level error from `message`
  - `{ ok: false, reason: "server" | "rate_limited" }` → inline `Something went wrong. Please try again in a minute.` and re-enable
- Footer with `Lock` icon: `Your info is private. No spam, ever.`
- All copy via `useLanguage().t` to honor NL

### T19 — `app/_actions/waitlist.ts`
`"use server"`. Implement exactly per `DESIGN.md` → *Server Action*:
- Zod schema: `restaurant` trim 1–200, `email` trim lowercase email max 254, `city` trim 1–120, `locale` enum `en|nl` default `en`
- Read `headers()` for `x-forwarded-for` + `user-agent`
- `ipHash = sha256(ip + WAITLIST_IP_SALT)` using `node:crypto`. **Never store raw IPs.**
- `createClient(NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })`
- Insert with `source: "landing"`, `user_agent`, `ip_hash`
- Map Postgres `23505` → `{ ok: false, reason: "duplicate" }`; otherwise `server`
- Discriminated return: `{ ok: true } | { ok: false, reason: "validation"|"duplicate"|"rate_limited"|"server", message? }`

### T20 — Supabase: project, table, indexes, RLS
- Create project in EU (Frankfurt or Ireland)
- `create extension if not exists citext;`
- Create `public.waitlist` with schema from `DESIGN.md` → *Table schema*
- Unique index on `lower(email)`, index on `created_at desc`
- `alter table public.waitlist enable row level security;` with **no policies** (RLS denies all; service role bypasses)
- Capture `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` for T25 — never ship the anon key

---

## Page wiring & SEO

### T21 — `app/page.tsx`
Server Component. Compose in this exact order:
```
<Nav />
<Hero />
<Intro />
<PainPoints />
<HowItWorks />
<Benefits />
<TargetAudience />
<CtaBanner />
<Footer />
```
`WaitlistDialog` is mounted inside `WaitlistProvider`, not here.

### T22 — SEO / static assets
Under `public/`:
- `favicon.ico` (32×32 multi-resolution, derived from T3's `favicon.svg`)
- `icon.png` (512×512), `apple-touch-icon.png` (180×180)
- `og-image.jpg` (1200×630, hero brand moment + `Split the Bill Before Payment.`)
- `robots.txt` (`User-agent: * / Allow: /`, `Sitemap: https://dongypay.com/sitemap.xml`)

Add `app/sitemap.ts` returning `MetadataRoute.Sitemap` with `https://dongypay.com/` (`weekly`, priority 1). `/privacy` and `/terms` entries deferred until those pages graduate from placeholders.

### T23 — Hero images
Source three 1920×1280 images for `public/hero-slide-{1,2,3}.jpg`. **Positional binding** — do not reorder without re-shooting:
- `hero-slide-1.jpg` → Smart Checkout: warm restaurant interior, group dining, payment moment visible
- `hero-slide-2.jpg` → Faster Service: busy/peak-hours scene, staff in motion, full dining room
- `hero-slide-3.jpg` → More Revenue: checkout/payment close-up, guest on phone or card terminal

Avoid abstract fintech gradients, generic card-terminal stock, cartoons.

### T24 — `not-found.tsx`, `app/privacy/page.tsx`, `app/terms/page.tsx`
- `app/not-found.tsx`: render `Nav`, centered `max-w-3xl`, H2 `Page not found.`, body `The link you followed may be broken, or the page may have moved.`, `btn-premium` link to `/` with `Back to home`. No footer.
- `app/privacy/page.tsx` and `app/terms/page.tsx`: same `Nav` + `Footer` as landing for brand continuity. H1 `Privacy Policy` / `Terms of Service` with placeholder paragraph: `Our full privacy policy is being finalized. For data requests in the meantime, contact hello@dongypay.com.` (and a parallel placeholder for Terms).

### T25 — `.env.example` and env documentation
Commit `.env.example`, do not commit `.env.local`. Document:
```
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
WAITLIST_IP_SALT=<32-char random string>
```
Note: `WAITLIST_IP_SALT` should rotate (daily cron or annually) for GDPR unlinkability. In production these are injected by the runtime via `compose.yaml` `env_file:` — never baked into the image.

---

## Build & deploy

### T26 — Multi-stage `Dockerfile` + `.dockerignore`
Three stages per `DESIGN.md` → *Build & deploy*:
1. **`deps`**: `FROM oven/bun:1`. Copy `package.json` + `bun.lockb`. `RUN bun install --frozen-lockfile`.
2. **`builder`**: copy source + `node_modules` from `deps`. `RUN bun run build`.
3. **`runner`**: `FROM node:20-alpine`. Copy only `.next/standalone`, `.next/static`, `public/`. `EXPOSE 3000`. Add non-root `node` user, `USER node` before `CMD ["node", "server.js"]`.

`.dockerignore` excludes `node_modules`, `.next`, `.git`, `.env*`, `README.md`, `.context/`, etc. Depends on T1 (`output: "standalone"`).

### T27 — `compose.yaml`
Single service running the image, internal port 3000, `env_file: .env` mounted at runtime, `restart: unless-stopped`. Reverse proxy (Caddy/nginx) terminating TLS on 443 is operator-side and out of scope for this file — document in README.

### T28 — `.circleci/config.yml`
Three jobs:
1. **verify**: `bun install`, `bun run lint`, `bun run typecheck`
2. **build-image**: `docker build -t registry.example.com/dongypay:$CIRCLE_SHA1 .`, `docker push`
3. **deploy** (manual approval): SSH to prod, `docker pull`, `docker compose up -d`. Keep previous tag for one-command rollback.

---

## QA

### T29 — Run `DESIGN.md` *Quality Checklist*
- First viewport says `Split the Bill Before Payment`
- Hero text re-animates on every slide change
- Every primary CTA opens the same waitlist modal
- EN/NL switching works and persists
- Light/dark switching works and persists with **no flash on first paint** (verify pre-hydration script in a private window)
- Mobile card rows scroll horizontally without clipping text
- Desktop card sections use the exact breakpoints from the *Grid breakpoints by section* table
- How It Works shows four **distinct** mini phone UIs (not placeholder boxes, not a single repeated mockup)
- Pain Points renders identically in light and dark mode
- Text contrast OK in both themes
- Footer has logo, navigation, legal, contact, LinkedIn/Instagram/Twitter, copyright
- Waitlist validation errors render in red (proves `--destructive` wired); modal background is opaque (proves `--popover` wired)

Stack:
- `next.config.ts` has `output: "standalone"`
- `bun run build`, `bun run lint`, `bun run typecheck` are clean
- `docker build .` succeeds; `docker run -p 3000:3000 <image>` serves the page on `http://localhost:3000`
- The container runs as non-root
- CircleCI verify/build-image/deploy pipeline is green; deploy is manual-approval gated

---

## Risks / deferred items

Not blocking implementation; flag during T29 if releasing publicly:

- **No analytics, no third-party scripts, no cookie banner in v1.** That posture is what keeps the site GDPR-compliant without consent UI. Adding any analytics/embed/pixel requires a banner before deploy.
- **Privacy / Terms are placeholders.** The `Your info is private. No spam, ever.` waitlist line is the only on-page disclosure until `/privacy` has real content.
- **No per-IP rate limiting on the Server Action** in v1. `ip_hash` makes after-the-fact audit possible. Add Upstash Redis (`@upstash/ratelimit`, 5/IP/hour) if abuse appears.
- `About Us` / `For Restaurants` / `For Customers` are anchors today; promoting them to real routes is a future change.
- Cookie-driven SSR language switching is deferred; current NL hydration produces a single-frame EN→NL swap.
