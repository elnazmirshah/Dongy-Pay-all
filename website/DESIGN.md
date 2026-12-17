# DongyPay Design Style Guide

This guide documents the design and page structure used by the current DongyPay landing site so AI coding tools can recreate the same product experience in a new codebase.

Source reviewed:
- Reference repository: `Amirmougouei/presto-pay`, commit `c281c72` (TanStack Start prototype — used as a **visual and structural reference only**; the target stack below is different).
- Live page: `dongypay.com`.

Target stack and deployment for the rebuild are different from the reference repo and are defined in the "Stack & Build" section below. The reference repo is on TanStack Start + Cloudflare Workers. The rebuild is on Next.js (App Router) packaged as a Docker image and run on a self-hosted Linux server.

## Product Positioning

DongyPay is a restaurant checkout product for group dining. The core message is:

> Split the bill before payment.

### Audience scope (website)

This website targets **restaurant operators only**. There is no customer-facing surface yet. Every nav entry, footer link, hero CTA, and section heading speaks to restaurant owners, managers, and operations leads — not diners.

Implications:
- The navigation must not advertise a "For Customers" destination. A future customer landing page can re-introduce that entry once it actually exists.
- Section copy uses operator vocabulary (table turnover, peak hours, unpaid items, POS, onboarding), not diner vocabulary (split, settle, share).
- The waitlist is for restaurants only; the dialog collects restaurant name, email, and city.

### Brand naming convention

- **`Dongy`** is the brand wordmark. Use it in body copy, copyright notices, logo alt text, and conversational mentions of the brand.
- **`DongyPay`** is the product/domain name (`dongypay.com`, `hello@dongypay.com`). Use it in URLs, email addresses, and the `<title>` tag where the domain is the recognizable identifier.

Do not mix the two in the same sentence. The logo file is `dongy-logo.png`; the email is `hello@dongypay.com`; the footer copyright reads `© {year} Dongy.`

The site should feel like a premium restaurant operations tool: modern, trustworthy, fast, and practical. It should not feel like a generic fintech dashboard or a playful consumer app. The design must sell operational outcomes: faster table turnover, fewer staff interruptions, no unpaid items, and more tip opportunities.

## Stack & Build

### Runtime

- **Framework:** Next.js 15 with the App Router and React Server Components.
- **React:** 19.
- **Language:** TypeScript.
- **Styling:** Tailwind CSS v4 via `@tailwindcss/postcss`. Tokens are CSS custom properties bridged to Tailwind utilities through `@theme inline` in `app/globals.css` (see "Core Visual Language" below — this bridge is mandatory, not optional).
- **UI primitives:** shadcn-style components built on Radix UI, generated into `components/ui/*` (Dialog, Button, Input, Label at minimum for the waitlist modal).
- **Icons:** `lucide-react`.
- **Animation:** `motion` (Framer Motion's official React package).
- **Forms:** `react-hook-form` + `zod` + `@hookform/resolvers`.
- **Fonts:** `next/font/google` loading Inter — gives self-hosted, FOUT-free font delivery.
- **Package manager:** Bun (`bun.lockb`, `bunfig.toml`). `bun install`, `bun run dev`, `bun run build`.

### File layout

```
.
├── app/
│   ├── layout.tsx              # Root Server Component. Loads Inter via next/font,
│   │                           # declares <html> + <body>, includes the pre-hydration
│   │                           # theme script, mounts <Providers>, exports `metadata`.
│   ├── page.tsx                # The landing page. Server Component composing the
│   │                           # section components — all interactivity is inside
│   │                           # the <Providers> client boundary below it.
│   ├── _providers.tsx          # "use client". Nests ThemeProvider > LanguageProvider
│   │                           # > WaitlistProvider in that exact order. Underscore
│   │                           # prefix marks it as a private (non-routable) file.
│   ├── globals.css             # Tokens, @theme inline, base + utility layers.
│   ├── favicon.ico
│   └── robots.txt              # Optional; can also live in public/
│
├── components/
│   ├── landing/
│   │   ├── Nav.tsx             # "use client" — theme + language + waitlist
│   │   ├── Hero.tsx            # "use client" — slideshow state + waitlist
│   │   ├── Intro.tsx           # "use client" — useLanguage()
│   │   ├── PainPoints.tsx      # "use client" — useLanguage()
│   │   ├── HowItWorks.tsx      # "use client" — phone mocks + useLanguage()
│   │   ├── Benefits.tsx        # "use client" — useLanguage() + waitlist
│   │   ├── TargetAudience.tsx  # "use client" — useLanguage()
│   │   ├── CtaBanner.tsx       # "use client" — useLanguage() + waitlist
│   │   ├── Footer.tsx          # "use client" — useLanguage()
│   │   ├── WaitlistDialog.tsx  # "use client" — Radix Dialog + react-hook-form
│   │   ├── WaitlistContext.tsx # "use client"
│   │   ├── LanguageContext.tsx # "use client"
│   │   └── ThemeContext.tsx    # "use client"
│   └── ui/                     # shadcn-generated primitives (button, input,
│                               # label, dialog, …). Generated via `bunx shadcn add`.
│
├── lib/
│   └── utils.ts                # `cn()` helper (clsx + tailwind-merge). Required
│                               # by every shadcn primitive — do not skip.
│
├── public/
│   ├── hero-slide-1.jpg
│   ├── hero-slide-2.jpg
│   ├── hero-slide-3.jpg
│   └── dongy-logo.png
│
├── .circleci/
│   └── config.yml              # verify → build-image → deploy
│
├── components.json             # shadcn config (style, RSC flag, paths,
│                               # tailwind config location, aliases).
├── next.config.ts              # Must set `output: "standalone"`.
├── tsconfig.json               # Includes the `@/*` path alias to project root.
├── postcss.config.mjs          # `@tailwindcss/postcss` plugin only.
├── package.json
├── bun.lockb
├── .gitignore
├── .dockerignore               # Exclude node_modules, .next, .git, .env*, etc.
├── Dockerfile                  # Multi-stage: deps (bun) → builder → runner (alpine).
├── compose.yaml                # Production runtime: image, port, env, restart policy.
└── .env.example                # Document expected env vars; never commit real .env
```

Notes on this layout:

- **No `src/` directory.** Next.js App Router supports both `app/...` and `src/app/...`. We pick the flatter layout for shorter imports. If the project later grows enough that the root gets noisy, move `app/`, `components/`, and `lib/` under `src/` — nothing in this spec changes except import paths.
- **`app/_providers.tsx`** uses the underscore-prefix convention for private (non-routable) files inside the App Router. `providers.tsx` without the underscore also works (only `page.tsx` / `route.ts` create routes), but the underscore makes the intent explicit.
- **`lib/utils.ts` is mandatory** if you use any shadcn primitive. It exports `cn(...inputs) = twMerge(clsx(inputs))` and every generated component imports it via the `@/lib/utils` alias.
- **`components.json`** stores the shadcn aliases (`@/components`, `@/lib/utils`, etc.) and the React Server Components flag. Without it, `bunx shadcn add <component>` cannot run.
- **`tsconfig.json` must include the `@/*` path alias** mapping to `./*` (or `./src/*` if you adopted `src/`). Every shadcn import and every cross-component import in this spec uses `@/...`.
- **Assets — `public/` vs bundler imports.** The reference repo imports images from `src/assets/` so the bundler hashes them. In this Next.js layout the simpler option is to put images in `public/` and reference them by absolute path (`/hero-slide-1.jpg`). If you want `next/image` optimization and content-hashed filenames, you can instead `import slide1 from "@/public/hero-slide-1.jpg"` (Next.js's image loader handles both). Either is fine; pick one and be consistent.
- Every landing component reads at least one of the three contexts, so each needs `"use client"` at the top. `app/page.tsx` itself stays a Server Component — Server Components can import Client Components, but the inverse is not true.

### Build & deploy

The build artifact is a **Docker image**. CircleCI builds it; the image is pulled and run on a self-hosted Linux server. There is no Vercel, no Cloudflare Workers, no edge runtime.

1. **`next.config.ts`** sets `output: "standalone"`. This produces a self-contained `.next/standalone/server.js` runtime with only the dependencies the app actually imports.
2. **`Dockerfile`** is multi-stage:
   - `deps`: `oven/bun:1` base. Copy `package.json` + `bun.lockb`. Run `bun install --frozen-lockfile`.
   - `builder`: copy source + node_modules from `deps`. Run `bun run build`. Output is `.next/standalone`, `.next/static`, and `public/`.
   - `runner`: `node:20-alpine` base. Copy only the three output directories from `builder`. `EXPOSE 3000`. `CMD ["node", "server.js"]`.
   - Add a non-root `node` user and `USER node` before `CMD` so the container does not run as root.
3. **CircleCI** runs the pipeline on push:
   - Job 1 (`verify`): `bun install`, `bun run lint`, `bun run typecheck`.
   - Job 2 (`build-image`): `docker build -t registry.example.com/dongypay:$CIRCLE_SHA1 .`, `docker push`.
   - Job 3 (`deploy`, manual approval): SSH to the production server, `docker pull`, `docker compose up -d`. Keep the previous image tag around for one-command rollback.
4. **Production runtime** on the self-hosted server:
   - `docker compose` runs the Next.js container on port 3000 (internal).
   - A reverse proxy (Caddy or nginx) terminates TLS in front of it on 443 and forwards to the container.
   - Environment variables are injected by the runtime (via `compose.yaml` or a `.env` file mounted at runtime), never baked into the image.
   - Logs go to stdout/stderr; Docker captures them.

Because the runtime is plain Node on the user's own server, there are no edge-runtime restrictions: any Node API or filesystem access is fine if the waitlist later persists server-side.

## Site Structure

Build the page as one continuous landing page with these sections, in this exact order:

1. Sticky navigation
2. Full-bleed image slideshow hero
3. Intro statement with three proof pills
4. Dark pain-points section
5. How-it-works cards with mini phone UI mockups
6. Benefits/stat cards
7. Target audience cards
8. Large gradient call-to-action banner
9. Footer
10. Global waitlist modal

Keep the page single-purpose. Every major CTA should open the same waitlist dialog.

## Layout System

- Use a centered content container: `max-w-6xl`, horizontal padding `px-6`.
- Use generous vertical section spacing: `py-24` on mobile/tablet and `md:py-32` for major content sections.
- Use `max-w-3xl` for centered section headings and `max-w-2xl` for supporting body copy.
- Use card grids on desktop and horizontal scroll-snap card rows on mobile.
- Keep repeated cards visually consistent: rounded corners, subtle border, gentle elevation, icon block, title, body.
- Use full-width bands for sections. Avoid nesting cards inside cards except for purpose-built mini phone mockups.

### Grid breakpoints by section

| Section | Mobile (`<sm`) | `sm` | `md` | `lg+` |
|---|---|---|---|---|
| Pain Points | h-scroll snap, card `minWidth: 80%`, snap-align center | — | `grid-cols-2` | `grid-cols-3` |
| How It Works | h-scroll snap, card width `78%` | `grid-cols-2` | `grid-cols-2` | `grid-cols-4` |
| Benefits | h-scroll snap, card width `80%` | `grid-cols-2` | `grid-cols-2` | `grid-cols-3` |
| Target Audience | h-scroll snap, card width `78%` | `grid-cols-2` | `grid-cols-2` | `grid-cols-4` |
| Footer | single column | — | `grid-cols-[1.4fr_1fr_1fr_1fr]` | (same) |
| CTA Banner | single column | — | `grid-cols-[1.4fr_1fr]` | (same) |

Vertical padding rhythm:
- Most sections: `py-24 md:py-32`.
- Intro: `py-24 md:py-28`.
- Pain Points: `py-20` literal (80px top/bottom), deliberately tighter — see Pain Points spec.
- CTA Banner: `py-20 md:py-28`.

## Core Visual Language

The brand is built around emerald green, deep forest green, white, and soft slate neutrals.

### Complete `app/globals.css`

Tailwind v4 only wires CSS variables to utility classes when they are declared inside `@theme inline`. Without this block, classes like `bg-background`, `text-foreground`, `border-border`, and `text-primary` silently produce nothing. Use this file verbatim — token values, the `@theme inline` map, the `--popover`/`--destructive` pairs, and the layer ordering all matter. Both light and dark blocks define **all** of the same custom property names.

```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --radius-2xl: calc(var(--radius) + 8px);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary-glow: var(--primary-glow);
  --color-primary-deep: var(--primary-deep);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-ring-offset-background: var(--background);
}

:root {
  --radius: 0.875rem;
  --background: oklch(0.985 0.004 240);
  --foreground: oklch(0.20 0.02 250);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.20 0.02 250);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.20 0.02 250);
  --primary: oklch(0.42 0.13 162);
  --primary-foreground: oklch(0.99 0.004 95);
  --primary-glow: oklch(0.58 0.15 160);
  --primary-deep: oklch(0.28 0.08 165);
  --secondary: oklch(0.965 0.006 240);
  --secondary-foreground: oklch(0.22 0.015 250);
  --muted: oklch(0.965 0.006 240);
  --muted-foreground: oklch(0.50 0.02 250);
  --accent: oklch(0.95 0.03 162);
  --accent-foreground: oklch(0.32 0.1 162);
  --destructive: oklch(0.6 0.22 27);
  --destructive-foreground: oklch(0.99 0.003 247);
  --border: oklch(0.92 0.008 240);
  --input: oklch(0.92 0.008 240);
  --ring: oklch(0.42 0.13 162);

  --gradient-emerald: linear-gradient(135deg, var(--primary-deep), var(--primary-glow));
  --gradient-text: linear-gradient(135deg, oklch(0.22 0.02 250), var(--primary));
  --shadow-elegant: 0 20px 50px -25px color-mix(in oklab, var(--primary) 35%, transparent);
  --shadow-card: 0 1px 2px rgba(15,23,42,0.04), 0 8px 24px -12px rgba(15,23,42,0.08);
}

.dark {
  --background: oklch(0.14 0.035 162);
  --foreground: oklch(0.97 0.015 160);
  --card: oklch(0.235 0.05 162);
  --card-foreground: oklch(0.97 0.015 160);
  --popover: oklch(0.235 0.05 162);
  --popover-foreground: oklch(0.97 0.015 160);
  --primary: oklch(0.66 0.18 155);
  --primary-foreground: oklch(0.10 0.025 162);
  --primary-glow: oklch(0.78 0.17 158);
  --primary-deep: oklch(0.30 0.10 162);
  --secondary: oklch(0.22 0.045 162);
  --secondary-foreground: oklch(0.96 0.015 160);
  --muted: oklch(0.22 0.045 162);
  --muted-foreground: oklch(0.74 0.03 160);
  --accent: oklch(0.30 0.08 162);
  --accent-foreground: oklch(0.94 0.06 160);
  --destructive: oklch(0.62 0.22 27);
  --destructive-foreground: oklch(0.99 0.003 247);
  --border: oklch(0.32 0.05 162);
  --input: oklch(0.28 0.05 162);
  --ring: oklch(0.66 0.18 155);

  --gradient-emerald: linear-gradient(135deg, oklch(0.38 0.13 162), var(--primary-glow));
  --gradient-text: linear-gradient(135deg, oklch(0.97 0.015 160), var(--primary-glow));
  --shadow-elegant: 0 22px 55px -25px color-mix(in oklab, var(--primary-glow) 45%, transparent);
  --shadow-card: 0 1px 2px rgba(0,0,0,0.5), 0 12px 32px -14px rgba(0,0,0,0.7);
}

@layer base {
  * { border-color: var(--color-border); }
  html { scroll-behavior: smooth; }
  body {
    background-color: var(--color-background);
    color: var(--color-foreground);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    font-feature-settings: "cv11", "ss01";
  }
  h1, h2, h3 { letter-spacing: -0.03em; }
}

@layer utilities {
  .text-gradient {
    background: var(--gradient-text);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  .text-gradient-emerald {
    background: var(--gradient-emerald);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  .glass-card {
    background: color-mix(in oklab, var(--card) 75%, transparent);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid color-mix(in oklab, var(--border) 80%, transparent);
    box-shadow: var(--shadow-card);
  }
  .btn-premium {
    background: var(--gradient-emerald);
    color: var(--primary-foreground);
    transition: transform .25s ease, box-shadow .25s ease, filter .25s ease;
  }
  .btn-premium:hover {
    transform: translateY(-1px) scale(1.02);
    box-shadow: var(--shadow-elegant);
    filter: brightness(1.05);
  }
  .radial-blur {
    position: absolute;
    border-radius: 9999px;
    filter: blur(80px);
    pointer-events: none;
    z-index: -1;
  }
  .h-snap {
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  .h-snap::-webkit-scrollbar { display: none; }
  .h-snap > * { scroll-snap-align: start; }
}
```

Notes:
- `@custom-variant dark (&:is(.dark *))` makes Tailwind's `dark:` prefix match any element inside an ancestor with class `dark` — which is what the theme provider toggles on `<html>`.
- The `--popover` / `--popover-foreground` pair is needed by Radix-based primitives (Dialog, Popover, Select, DropdownMenu). Without it, the waitlist modal renders with a transparent background.
- The `--destructive` / `--destructive-foreground` pair is needed by the inline form-validation error text in the waitlist dialog (`text-destructive`). Without it, errors are invisible.

## Typography

- Font: `Inter`, falling back to `ui-sans-serif`, `system-ui`, `sans-serif`.
- Body: antialiased, clean, operational.
- Hero H1: `text-4xl md:text-6xl lg:text-[68px]`, `font-semibold`, `leading-[1.05]`, `tracking-tight`.
- Section H2: `text-4xl md:text-5xl`, `font-semibold`, `tracking-tight`.
- Card titles: `text-lg` or `text-xl`, `font-semibold`, `tracking-tight`.
- Body copy: `text-base md:text-lg` in hero and intros; `text-sm leading-relaxed` inside cards.
- Use `text-balance` for headings and `text-pretty` for marketing body text.

## Navigation

The nav is sticky and compact:

- Sticky at `top-0`, `z-50`.
- Height changes on scroll: `h-20` at top, `h-16` after scrolling.
- Background changes from transparent blur to `bg-background/85` with border.
- Left side: Dongy logo image (links to `/`).
- Center (desktop only, `md:` and up): primary nav links.
- Right side: on `md+`, language switcher + theme toggle + waitlist CTA. On `<md`, the language switcher and theme toggle are hidden from the top bar (they live inside the drawer instead), leaving just the short `Join` CTA followed by the hamburger button.
- Language switcher is a rounded segmented control with `EN` and `NL`.
- Theme toggle is a circular icon button using `Sun` and `Moon`.
- CTA is a pill button using the premium gradient and an `ArrowRight` icon.

### Primary nav links

The desktop nav exposes three restaurant-facing links in this exact order:

| Label | Destination | Type |
|---|---|---|
| `Home` | `/` (or `#top` anchor) | Same-page |
| `About Us` | `#about` → falls back to `/about` if/when a dedicated route ships | Anchor for now |
| `For Restaurants` | `#how` (the How It Works section) | Anchor |

Implementation rules:
- Anchor-style links use smooth scroll (already enabled by `html { scroll-behavior: smooth }`).
- The active link gets `text-foreground`; inactive links use `text-muted-foreground hover:text-foreground`.
- Link styling: `text-sm font-medium`, generous horizontal spacing (`gap-8`).
- Per the **Audience scope** statement in Product Positioning, the navigation deliberately omits any "For Customers" entry. If a real customer-facing page ships later, add it back via a new row above.
- If/when `About Us` or `For Restaurants` graduate from anchors to standalone routes, update the table above and the corresponding `href`s. Until then, anchors are the single source of truth so nav clicks never produce a 404.

### Mobile navigation (drawer)

On `<md` the desktop link row is hidden and a hamburger button is shown to the right of the theme toggle, sharing the same circular `h-9 w-9` border treatment. Tapping it opens a right-side drawer.

- Trigger: `Menu` icon (lucide), `aria-label={t("nav_menu_open")}`, opens a Radix `Dialog` configured as a sheet.
- Panel: `fixed inset-y-0 right-0`, `max-w-[320px]`, `bg-background text-foreground`, hairline left border, soft shadow.
- Motion: 200ms `slide-in-from-right` + `fade-in-0` on the scrim; mirrored on close. Respects `prefers-reduced-motion`.
- Header: brand logotype + close button (`X` icon, `aria-label={t("nav_menu_close")}`).
- Body: the same three nav links, stacked, each `min-h-[48px]`, `text-lg font-semibold`, full-row tappable, hover `bg-accent`. Tapping a link closes the drawer and smooth-scrolls to the anchor.
- Footer of drawer: language switcher + theme toggle on one row, then a full-width `btn-premium` "Join the Waitlist" CTA. The CTA also closes the drawer when tapped (the waitlist dialog opens instead).
- A11y: `role="dialog"`, `aria-modal="true"`, `aria-labelledby` points at a visually-hidden `DialogTitle` reading `{t("nav_menu_title")}` ("Site navigation"). Esc closes; outside click closes; focus traps inside the drawer and returns to the trigger on close (Radix handles this).

The top bar on `<md` is intentionally minimal to avoid horizontal overflow: **logo (left) → short `Join` CTA → hamburger (right)**, in that left-to-right order. The language switcher and theme toggle do not appear in the mobile top bar; they live exclusively inside the drawer.

## Hero

The hero is the strongest brand moment:

- Use a full-bleed restaurant image slideshow as the background.
- Keep content over the image, not in a card.
- Use at least three hero slides with different restaurant/payment scenes.
- Crossfade slides every 6 seconds with a long ease-out opacity transition.
- Add a strong dark overlay for text legibility:
  `linear-gradient(115deg, rgba(4,21,13,0.78), rgba(6,30,20,0.6), rgba(0,0,0,0.55))`.
- Add a subtle emerald radial glow over the image.
- Hero content container: `min-h-[640px] md:min-h-[720px]`, centered vertically.
- Use a small glassy eyebrow pill with `Sparkles`.
- Primary CTA: waitlist.
- Secondary CTA: anchor link to `#how`.
- Include slider dots and previous/next circular controls.

## Section Patterns

### Intro

Purpose: state the product category clearly.

- Centered text-only section.
- Gradient H2.
- One concise paragraph explaining that DongyPay is not just a QR payment tool; it is a split-before-payment settlement platform.
- Three rounded proof pills with icons:
  - Scan table QR
  - Split before payment
  - Direct settlement

### Pain Points

Purpose: make the restaurant problem concrete.

**This section is theme-independent.** It must look identical in light and dark mode. Apply the colors below as literal inline styles or hard-coded values, **not** through theme tokens like `bg-background` / `text-foreground`. The dark forest is part of the section's identity, not a dark-mode treatment.

- Background: literal `#061E14`.
- Body text: white, with `rgba(255,255,255,0.75)` for secondary copy.
- Section padding: `py-20` literal (80px top/bottom), slightly tighter than the global `py-24 md:py-32` rhythm.
- Decorative layers (all `aria-hidden`, absolutely positioned, `pointer-events-none`):
  - Two radial emerald glow blobs, ~400×400 px, opacity 0.3-0.4, `filter: blur(80px)`. One in the top-left (`-left-32 top-10`), one in the bottom-right (`-right-32 bottom-10`). Use `color-mix(in oklab, var(--primary-glow) 60%, transparent)`.
  - A 56×56 px white grid texture overlay at opacity `0.06`, applied via linear-gradient backgrounds (`linear-gradient(to right, white 1px, transparent 1px)` + the same for `to bottom`).
- Cards:
  - Background `rgba(255, 255, 255, 0.05)`, border `1px solid rgba(255, 255, 255, 0.1)`, `backdrop-blur-md`, `rounded-2xl`, `p-7`.
  - Top edge has a 1px gradient rule: `linear-gradient(90deg, transparent, color-mix(in oklab, var(--primary-glow) 80%, transparent), transparent)`.
  - Icon block: 48×48 (`h-12 w-12`), `rounded-xl`, `rgba(255,255,255,0.06)` background with `rgba(255,255,255,0.1)` border, icon stroked at `1.6` and 20 px (`h-5 w-5`).
  - Title in pure white; body in `rgba(255,255,255,0.7)`.
- Use five cards (titles and copy in "Exact Site Copy" below):
  - The Queue
  - Wasted Time
  - Occupied Tables
  - Lost Revenue
  - Missed Tips
- Mobile: cards horizontally scrollable with `scrollSnapType: x mandatory`, each `minWidth: 80%`, `scrollSnapAlign: center`.
- Desktop: `md:grid-cols-2 lg:grid-cols-3`.

### How It Works

Purpose: explain the actual product flow.

- Anchor this section with `id="how"`.
- Use a soft contrasting band: `bg-secondary/60`, with top and bottom `border-border/60`.
- Use four cards:
  - 01 Scan
  - 02 View the Bill
  - 03 Select & Tip
  - 04 Pay Directly
- Each card has an `aspect-[4/5]` media area above the card copy, with a soft accent gradient background: `bg-gradient-to-br from-accent/40 via-background to-accent/60`.
- In the top-left of the media area, render a small pill: `rounded-full bg-background/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary` displaying `Step 01`, `Step 02`, etc.
- Inside the media area, center one of the four phone mockups below.
- Card body (under the media area): `text-xl font-semibold` title, `text-sm leading-relaxed text-muted-foreground` body copy.
- Add a centered `btn-premium` CTA below the cards with copy `Join the Waitlist`.

#### Shared `PhoneFrame` wrapper

All four mockups are drawn in React/Tailwind and share a frame component. **No image assets — these are pure markup.**

- Outer frame: `w-[150px] rounded-[1.4rem] border border-foreground/10 bg-foreground p-1.5 shadow-xl`.
- Inner screen: `rounded-[1.05rem] bg-background overflow-hidden`.
- Status bar at the top of the inner screen: `flex items-center justify-between px-3 py-1.5 text-[8px] font-medium text-foreground/70` showing `9:41`, a small pill notch (`h-0.5 w-6 rounded-full bg-foreground/20`), and `100%`.

#### Step 01 — `ScanMock`

- Above-fold label (`text-[8px] font-semibold uppercase tracking-widest text-primary`): `Table 14`.
- A 96×96 dark square (`h-24 w-24 rounded-xl bg-foreground/95`) centered, containing a large `QrCode` icon (`h-16 w-16 text-background`, `strokeWidth={1.5}`).
- Caption below: `Scan to open your bill` (text-[9px] font-medium).
- Subcaption: `No app required` (text-[8px] text-muted-foreground).

#### Step 02 — `BillMock`

- Section header row: small `Receipt` icon (`h-3 w-3 text-primary`) + `Live Bill` label.
- Item rows (four total, each `rounded-md bg-secondary/70 px-2 py-1 text-[9px]`):
  - `Risotto` / `€24.50`
  - `Burrata` / `€14.00`
  - `Ribeye` / `€38.00`
  - `House Red` / `€9.50`
- Item names are `font-medium text-foreground`; prices are `text-muted-foreground tabular-nums`.
- Footer total row, separated by `border-t border-border pt-1.5`, font `text-[9px] font-semibold`: `Total` / `€86.00`.

#### Step 03 — `SplitMock`

- Section header: `SplitSquareHorizontal` icon + `Your items` label.
- Same four items as Step 02, each row showing a checkbox + name. Three items are "mine" (Risotto, Burrata, House Red), one is not (Ribeye).
- Mine rows: `border border-primary/30 bg-accent/60`, name in `font-medium text-foreground`, checkbox filled with primary and a white `Check` icon.
- Not-mine rows: `border border-border bg-card`, name in `text-muted-foreground`, empty checkbox.
- Below the list: tip pill `rounded-md bg-primary/10 px-2 py-1 text-[8px] font-medium text-primary` reading `+ Add 10% tip`.

#### Step 04 — `PayMock`

- Section header: `CreditCard` icon + `Pay your share` label.
- Inverted dark card (`rounded-lg bg-foreground p-2.5 text-background`):
  - Eyebrow: `Your share` (text-[8px] uppercase tracking-widest opacity-70).
  - Amount: `€48.00` in `text-xl font-semibold tabular-nums`.
  - Pay button: `rounded-full bg-primary-glow py-1 text-center text-[9px] font-semibold` reading `Pay`.
- Confirmation row below: `rounded-md bg-accent/60 px-2 py-1.5 text-[8px] font-medium text-primary` with a `Check` icon and the text `Table auto-closed when paid`.

### Benefits

Purpose: quantify business value.

- Use light/background section with a subtle emerald radial glow.
- Use stat-forward glass cards.
- Five cards:
  - `12 min` Saved Per Table
  - `40%` Less Staff Time Wasted
  - `↑ Tips` Boost Your Staff Tips
  - `0` Zero Unpaid Items
  - `★★★★★` A Better Experience
- Stats should be large: `text-5xl md:text-6xl`, bold, gradient emerald.
- Include a CTA and small note: `6-month free pilot · Onboarding within 48 hours`.

### Target Audience

Purpose: clarify who the product is for.

- Use four cards:
  - Casual Dining
  - Cafés & Bars
  - Tourist-Heavy Restaurants
  - Restaurant Groups
- Use icon blocks and a thin gradient top rule on each card.
- Mobile uses horizontal snap; desktop uses a 4-column grid.

### CTA Banner

Purpose: final conversion push.

- Use a large rounded gradient container, `rounded-[2rem]`.
- Background: `var(--gradient-emerald)`.
- Use white text and a white button with deep green text.
- Layout: one-column on mobile, two-column on desktop with copy left and CTA right.
- Include a small uppercase eyebrow pill: `Invite-Only · 6-Month Free Pilot`.

### Footer

- Use the logo, tagline, social icons (LinkedIn, Instagram, Twitter — in that order, each a circular 36×36 button with hover state lifting and going emerald), navigation links, legal links, and contact details.
- Footer background should return to `bg-background`.
- Add a subtle top border and optional emerald radial glow.
- Contact should include `hello@dongypay.com` and `Rotterdam, Netherlands`.

#### Footer link destinations

The footer has three link groups. Use these exact `href`s:

| Group | Label | href | Notes |
|---|---|---|---|
| Navigate | `Home` | `/` | |
| Navigate | `About Us` | `#about` (mirrors nav) | Promote to `/about` later |
| Navigate | `For Restaurants` | `#how` | Anchor to How It Works |
| Legal | `Privacy Policy` | `/privacy` | See "Deferred: Legal pages" below |
| Legal | `Terms of Service` | `/terms` | See "Deferred: Legal pages" below |
| Contact | `hello@dongypay.com` | `mailto:hello@dongypay.com` | |
| Contact | `Rotterdam, Netherlands` | (plain text, no link) | |

#### Footer copyright line

Render the copyright in this exact format, with the year computed from `new Date().getFullYear()` (so it does not silently fall stale):

```
© {year} Dongy. All rights reserved.
```

Below the copyright, on a separate line, render the closing tagline: `Built for restaurants. Powered by smart split payments.`

## Cards and Buttons

### Cards

- Default card radius: `rounded-2xl`.
- Use `glass-card` for most light/dark theme cards.
- Use `hover:-translate-y-1` or `hover:-translate-y-1.5` for card lift.
- Use `hover:shadow-xl` for interactive emphasis.
- Icon blocks: `h-11 w-11` or `h-12 w-12`, `rounded-xl`.

### Buttons

- Primary buttons are gradient pills: `rounded-full`, `px-7 py-3.5`, `text-sm font-semibold`.
- Use `ArrowRight` at the end of conversion CTAs.
- Secondary hero button is a translucent white pill over the hero image.
- Icon-only buttons must be circular with visible hover state and accessible `aria-label`.

## Motion

Use motion sparingly and consistently:

- Section/card entrance: opacity from `0` to `1`, y from `16-24` to `0`.
- Duration: `0.5s` to `0.7s`.
- Use `viewport={{ once: true, margin: "-60px" }}`.
- Stagger repeated cards by `i * 0.08` or `i * 0.1`.
- Hover motion should be subtle: small lift and icon scale.
- Avoid constant decorative animation except the hero slideshow.

## Responsive Behavior

- Mobile:
  - Hero remains full-bleed with large readable type.
  - Cards in dense repeated sections become horizontal scroll-snap rows.
  - CTA buttons can stack vertically.
  - Nav hides long CTA label and uses short `Join`.
  - Nav link row is replaced by a hamburger drawer (right-side `Sheet`) containing the same links stacked, plus the language switcher, theme toggle, and a full-width waitlist CTA. See "Mobile navigation (drawer)" under Navigation.
- Desktop:
  - Use grids for card sections.
  - Hero content max width around `max-w-3xl`.
  - CTA banner uses two columns.

The reusable mobile snap utility (`.h-snap`) is defined once in `app/globals.css` (see "Core Visual Language"). Apply it to a horizontal flex container plus `overflow-x-auto` to get the carousel behavior on mobile.

## Content and Localization

- Support English and Dutch with a simple dictionary keyed by semantic IDs.
- Store selected language in `localStorage` using `dongy-lang`.
- Store selected theme in `localStorage` using `dongy-theme`.
- Keep copy direct and outcome-focused.
- Prefer restaurant operator language: table turnover, peak hours, staff time, unpaid items, tips, POS, onboarding.
- Avoid vague fintech language like "seamless payments" unless it is backed by a specific restaurant workflow.

## State & Providers

All client state is held in three React Context providers. They live in `app/providers.tsx` (marked `"use client"`) and nest in this exact order, outermost first:

```
<ThemeProvider>
  <LanguageProvider>
    <WaitlistProvider>
      {children}
    </WaitlistProvider>
  </LanguageProvider>
</ThemeProvider>
```

`app/layout.tsx` renders `<Providers>{children}</Providers>` once. There is no global Zustand/Redux/Jotai store; each provider holds local `useState` and a `useEffect` that syncs to `localStorage`.

### ThemeProvider

- State: `theme: "light" | "dark"`.
- Exposes: `{ theme, setTheme, toggle }`.
- Initial value: read from `localStorage["dongy-theme"]`. If absent, fall back to `window.matchMedia("(prefers-color-scheme: dark)").matches`.
- On every change, toggle the `dark` class on `document.documentElement` and write to `localStorage`.

**Hydration safety — required.** Because the initial theme depends on `localStorage` and `matchMedia`, both of which only exist on the client, the server cannot render the correct `dark` class on `<html>`. Without mitigation this causes a brief flash of the wrong theme on first paint. Mitigate it with a blocking inline script in `app/layout.tsx`, placed inside `<head>` before the body renders:

```tsx
// app/layout.tsx
<head>
  <script
    dangerouslySetInnerHTML={{
      __html: `
        (function () {
          try {
            var stored = localStorage.getItem('dongy-theme');
            var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            var theme = stored || (prefersDark ? 'dark' : 'light');
            if (theme === 'dark') document.documentElement.classList.add('dark');
          } catch (_) {}
        })();
      `,
    }}
  />
</head>
```

This runs synchronously before paint, sets the `dark` class on `<html>`, and prevents the flash. `ThemeProvider` then reads the same sources during mount and stays consistent.

### LanguageProvider

- State: `lang: "EN" | "NL"`, plus a `t(key)` lookup against the dictionaries (see "Exact Site Copy").
- Initial value: read from `localStorage["dongy-lang"]`. If absent, default to `"EN"`.
- On every change, write to `localStorage`.

**Hydration tradeoff.** SSR always renders the EN copy. NL users see a one-frame swap on hydration. This is acceptable for a marketing page and avoids the complexity of cookies + middleware. If a perfectly stable NL render is needed later, switch to a cookie set on the language toggle and read in `app/layout.tsx` via `cookies()` from `next/headers`.

### WaitlistProvider

- State: `isOpen: boolean`.
- Exposes: `{ open: () => void }`.
- Renders `<WaitlistDialog open={isOpen} onOpenChange={setIsOpen} />` as a sibling of `children`, so the modal is mounted exactly once globally.
- Every primary CTA in the page calls `useWaitlist().open()`.

## Exact Site Copy

Use this English copy for the recreated site. The current implementation also supports Dutch, but English should be the source copy unless the build explicitly needs both languages.

### Navigation

- Primary CTA: `Join the Waitlist`
- Mobile CTA: `Join`
- Language options: `EN`, `NL`
- Nav links (restaurant-only audience): `Home`, `About Us`, `For Restaurants`. The desktop link row is replaced by a hamburger drawer on `<md`.
- Hamburger ARIA copy: `Open menu` / `Close menu`, drawer title: `Site navigation` (visually hidden).

### Hero

Global eyebrow suffix:

- `For restaurants & cafés`

Slide 1:

- Eyebrow: `Smart Checkout`
- Title: `Split the Bill Before Payment.`
- Body: `A smarter checkout experience for your restaurant and your guests.`
- CTA: `Join the Waitlist`

Slide 2:

- Eyebrow: `Faster Service`
- Title: `Turn Tables Faster During Peak Hours.`
- Body: `Stop wasting time on manual calculations. Let guests scan, split, and pay in seconds.`
- CTA: `Request Early Access`

Slide 3:

- Eyebrow: `More Revenue`
- Title: `Never Miss an Unpaid Item or Tip Again.`
- Body: `Secure your revenue and boost staff tips with individual digital payments.`
- CTA: `Secure Your Spot`

Secondary CTA:

- `See how it works`

### Intro

- Title: `The Future of Group Restaurant Payments Starts Before Checkout.`
- Body: `We are not just another QR payment tool; we are a dedicated split-before-payment settlement platform for group dining. We enable your guests to scan a table QR code, select what they ordered, split the bill before payment, and pay their share directly online.`
- Pill 1: `Scan table QR`
- Pill 2: `Split before payment`
- Pill 3: `Direct settlement`

### Pain Points

- Title: `Does This Sound Familiar in Your Restaurant?`
- Subtitle: `Group checkout is slow, error-prone, and quietly limits your revenue.`

Cards:

- `The Queue` — `Large groups create long checkout queues and slow down service during your busiest peak hours.`
- `Wasted Time` — `Split payments require staff to manually juggle multiple guests, items, and payment methods.`
- `Occupied Tables` — `Tables stay occupied much longer while guests discuss, calculate, and complete their payments.`
- `Lost Revenue` — `Drinks, sauces, extras, and shared dishes are often forgotten or left unpaid in group bills.`
- `Missed Tips` — `You miss additional tip opportunities when the whole table pays as one single bill.`

### How It Works

- Title: `How It Works: From QR Scan to Paid Bill in Minutes.`
- Step label: `Step`

Steps:

- `01 Scan` — `Guests scan the QR code on their table.`
- `02 View the Bill` — `The live restaurant bill opens directly on each guest's phone.`
- `03 Select & Tip` — `Each guest selects their own items, shared items, adds a tip, and chooses their payment method.`
- `04 Pay Directly` — `Each payment goes directly to your restaurant, and the balance updates in real-time. Once the full bill is paid, the table is automatically closed.`

CTA:

- `Join the Waitlist`

Mini phone mockup labels:

- `Table 14`
- `Scan to open your bill`
- `No app required`
- `Live Bill`
- `Total`
- `Your items`
- `+ Add 10% tip`
- `Pay your share`
- `Your share`
- `Pay`
- `Table auto-closed when paid`

Example mini bill items:

- `Risotto` — `€24.50`
- `Burrata` — `€14.00`
- `Ribeye` — `€38.00`
- `House Red` — `€9.50`
- Total: `€86.00`
- Example share: `€48.00`

### Benefits

- Title: `Why Your Restaurant Needs This`
- Subtitle: `Faster checkout, fewer errors, and a perfectly smooth table flow.`

Cards:

- `12 min` — `Saved Per Table` — `Enjoy much faster table turnover during busy hours, allowing you to seat more guests.`
- `40%` — `Less Staff Time Wasted` — `Drastically reduce the staff time spent splitting bills manually at the POS.`
- `↑ Tips` — `Boost Your Staff Tips` — `Unlock far more opportunities for individual tips when guests pay on their own personal devices.`
- `0` — `Zero Unpaid Items` — `Eliminate the risk of unpaid or forgotten drinks and extras.`
- `★★★★★` — `A Better Experience` — `Provide a premium, stress-free checkout experience for large groups.`

CTA and note:

- CTA: `Request Early Access`
- Note: `6-month free pilot · Onboarding within 48 hours`

### Target Audience

- Title: `Built for Venues That Love Great Service`

Cards:

- `Casual Dining` — `Perfect for restaurants with frequent group tables, shared dishes, and heavy split-payment requests.`
- `Cafés & Bars` — `Ideal for high-volume venues where guests often order drinks, extras, and shared items separately.`
- `Tourist-Heavy Restaurants` — `Essential for venues serving international guests who may not use Dutch reimbursement tools like Tikkie.`
- `Restaurant Groups` — `Designed for multi-location operators looking for faster checkout, better payment data, and scalable operations.`

### CTA Banner

- Eyebrow: `Invite-Only · 6-Month Free Pilot`
- Title: `Ready to transform checkout at your restaurant?`
- Body: `Join the exclusive waitlist today and secure priority onboarding for our 6-month free pilot program.`
- Button: `Join the Waitlist`

### Footer

- Tagline: `The Future of Group Restaurant Payments.`
- Navigation group title: `Navigate`
- Legal group title: `Legal`
- Contact group title: `Contact`
- Navigate links: `Home` (`/`), `About Us` (`#about`), `For Restaurants` (`#how`)
- Legal links: `Privacy Policy` (`/privacy`), `Terms of Service` (`/terms`)
- Email: `hello@dongypay.com` (rendered as `mailto:` link)
- Location: `Rotterdam, Netherlands` (plain text)
- Copyright: `© {year} Dongy. All rights reserved.` — `{year}` is `new Date().getFullYear()`
- Closing line: `Built for restaurants. Powered by smart split payments.`

### Waitlist Dialog

- Eyebrow: `Invite-Only Waitlist`
- Title: `Join the Exclusive Waitlist`
- Description: `Currently invite-only. Our team will contact you within 48 hours.`
- Field: `Restaurant Name`
- Field: `Email Address`
- Field: `City`
- Submit button: `Join the Exclusive Waitlist`
- Submitting state: `Submitting...`
- Privacy line: `Your info is private. No spam, ever.`
- Success title: `Application Received`
- Success body: `Our onboarding team will review your POS compatibility within 48 hours.`
- Close button: `Close`
- Restaurant validation: `Please enter your restaurant name`
- Email validation: `Please enter a valid email`
- City validation: `Please enter your city`

## Waitlist Dialog

The waitlist modal is part of the conversion system:

- Use Radix/shadcn dialog primitives.
- Header has a light emerald accent background and an eyebrow pill.
- Required fields:
  - Restaurant Name
  - Email Address
  - City
- Validate with `zod` and `react-hook-form`.
- Submit state shows `Submitting...`.
- Success state replaces the form with a check icon, title, body, and close button.
- Include privacy reassurance with a `Lock` icon.

## Waitlist Backend (Supabase)

The waitlist persists to a Supabase Postgres database. The form submits via a Next.js Server Action — no public API route, no client-side Supabase key.

### Supabase project

- Create a project in the EU region (Frankfurt or Ireland) to keep data inside the EU.
- Two keys are issued; treat them differently:
  - `NEXT_PUBLIC_SUPABASE_URL` — safe to expose.
  - `SUPABASE_SERVICE_ROLE_KEY` — **server-only**, never imported by a Client Component. Used by the Server Action.
- Do **not** ship the `anon` key. The form does not read from the database, only writes, and writes go through the service role on the server.

### Table schema

```sql
create table public.waitlist (
  id           uuid primary key default gen_random_uuid(),
  restaurant   text not null check (char_length(restaurant) between 1 and 200),
  email        citext not null,
  phone        text not null check (char_length(phone) between 6 and 20),
  city         text not null check (char_length(city) between 1 and 120),
  locale       text not null default 'en' check (locale in ('en','nl')),
  source       text not null default 'landing',
  user_agent   text,
  ip_hash      text,                                  -- sha256(ip + daily_salt), never raw IP
  created_at   timestamptz not null default now()
);

create unique index waitlist_email_unique on public.waitlist (lower(email));
create index waitlist_created_at_idx on public.waitlist (created_at desc);

alter table public.waitlist enable row level security;
-- No policies: RLS denies everything by default. The Server Action writes via
-- the service role key, which bypasses RLS. The table is unreadable from the
-- client even if the anon key leaks.
```

The `citext` extension must be enabled once per project: `create extension if not exists citext;`.

### Environment variables

Add to `.env.example` (committed) and `.env.local` (not committed):

```
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
WAITLIST_IP_SALT=<32-char random string, rotated daily via cron or annually>
```

In production these are injected by the runtime (`compose.yaml` `env_file:` or container env), never baked into the Docker image.

### Server Action

`app/_actions/waitlist.ts` (server-only):

```ts
"use server";

import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { headers } from "next/headers";
import { createHash } from "node:crypto";

const Schema = z.object({
  restaurant: z.string().trim().min(1).max(200),
  email:      z.string().trim().toLowerCase().email().max(254),
  city:       z.string().trim().min(1).max(120),
  locale:     z.enum(["en", "nl"]).default("en"),
});

type SubmitResult =
  | { ok: true }
  | { ok: false; reason: "validation" | "duplicate" | "rate_limited" | "server"; message?: string };

export async function submitWaitlist(raw: unknown): Promise<SubmitResult> {
  const parsed = Schema.safeParse(raw);
  if (!parsed.success) return { ok: false, reason: "validation", message: parsed.error.issues[0]?.message };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const ua = h.get("user-agent") ?? null;
  const ipHash = createHash("sha256").update(ip + process.env.WAITLIST_IP_SALT!).digest("hex");

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } },
  );

  const { error } = await supabase.from("waitlist").insert({
    restaurant: parsed.data.restaurant,
    email:      parsed.data.email,
    city:       parsed.data.city,
    locale:     parsed.data.locale,
    source:     "landing",
    user_agent: ua,
    ip_hash:    ipHash,
  });

  if (error) {
    if (error.code === "23505") return { ok: false, reason: "duplicate" };
    return { ok: false, reason: "server" };
  }
  return { ok: true };
}
```

### Client wiring

Inside `WaitlistDialog.tsx`:

- `react-hook-form` resolves with `zodResolver` using the same schema shape as the server (`restaurant`, `email`, `city`).
- On submit, call the server action and switch on the discriminated `SubmitResult`:
  - `{ ok: true }` → show success state with copy from "Exact Site Copy → Waitlist Dialog".
  - `{ ok: false, reason: "duplicate" }` → show success state anyway (do not leak that the email is already in the waitlist; this is also a small enumeration-protection measure).
  - `{ ok: false, reason: "validation" }` → set a form-level error from `message`.
  - `{ ok: false, reason: "server" | "rate_limited" }` → show inline `Something went wrong. Please try again in a minute.` and re-enable the button.
- Disable the submit button while pending and show `Submitting...`.

### Rate limiting

Per-IP rate limiting is **deferred** to keep v1 small. If abuse appears, add Upstash Redis (`@upstash/ratelimit`) with a fixed-window limit of 5 submits per IP per hour, returning `{ ok: false, reason: "rate_limited" }`. The `ip_hash` column makes after-the-fact audit possible without storing raw IPs.

### Data protection notes

- Raw IPs are never stored. Only a salted SHA-256 hash.
- The salt (`WAITLIST_IP_SALT`) should rotate periodically; once rotated, old hashes become unlinkable, which is the desired GDPR posture.
- Email and restaurant are personal data under GDPR. The privacy page (deferred) must disclose retention and contact for deletion requests. Until that page exists, the waitlist dialog's existing `Your info is private. No spam, ever.` line is the only on-page disclosure — flag this if going live before `/privacy` is shipped.

## Asset Direction

Use real-looking restaurant and dining images. The imagery should communicate:

- Restaurant interiors
- Group dining
- Checkout/payment moment
- Premium casual hospitality

Avoid:

- Abstract fintech gradients as hero visuals
- Generic card terminal stock photos
- Dark blurred backgrounds where the venue is impossible to understand
- Cartoon illustrations for core product sections

The current implementation uses these files under `public/`:

| File | Use | Notes |
|---|---|---|
| `dongy-logo.png` | Nav + Footer logo | Rendered at `h-11` (nav top), `h-9` (nav scrolled), `h-12` (footer) |
| `hero-slide-1.jpg` | Hero Slide 1 background — `Smart Checkout` theme (`Split the Bill Before Payment.`) | 1920×1280, warm restaurant interior, group dining, payment moment visible |
| `hero-slide-2.jpg` | Hero Slide 2 background — `Faster Service` theme (`Turn Tables Faster During Peak Hours.`) | 1920×1280, busy/peak-hours scene, staff in motion, full dining room |
| `hero-slide-3.jpg` | Hero Slide 3 background — `More Revenue` theme (`Never Miss an Unpaid Item or Tip Again.`) | 1920×1280, checkout/payment close-up, individual guest on phone or card terminal |

The slide ↔ image binding is **positional**: `slides[0]` uses `hero-slide-1.jpg`, `slides[1]` uses `hero-slide-2.jpg`, `slides[2]` uses `hero-slide-3.jpg`. Do not reorder the slides without also re-shooting/re-naming the imagery, because the eyebrow + title + body of each slide are written to match its image's mood.

Reference all assets from `public/` with absolute paths (`/hero-slide-1.jpg`), or use `next/image` with `<Image>` for the hero slideshow if you want automatic optimization. The hero slideshow uses overlapping `<img>` tags with opacity transitions; if migrating to `<Image>`, set `priority` on the first slide and `fill` with `objectFit: cover`.

Mini phone mockups are drawn entirely in React/Tailwind — no image assets, no PNG screenshots. See "How It Works" for the per-step structure.

## SEO and Metadata

Export the page metadata from `app/layout.tsx` (or `app/page.tsx` for page-specific overrides):

```ts
// app/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dongypay | Split before payment",
  description:
    "Dongy is a dedicated split-before-payment platform for group dining. Guests scan, split, and pay their share directly — faster tables, fewer errors, more tips.",
  openGraph: {
    title: "Dongy — Split the Bill Before Payment",
    description:
      "Invite-only waitlist. A 6-month free pilot for selected restaurants and cafés.",
    url: "/",
    type: "website",
  },
  alternates: { canonical: "/" },
};
```

Rules:
- Exactly one `<h1>` on the page — it lives in the Hero.
- Every `<section>` should be semantic; the How It Works section must carry `id="how"` so the secondary hero CTA (`#how`) lands on it.
- Section anchor IDs (referenced by nav + footer links): `#about` (Intro section), `#how` (How It Works), `#benefits` (Benefits). The Intro section's outer `<section>` must carry `id="about"` so the `About Us` nav link resolves.
- Set `lang="en"` on `<html>` by default. If you later want SSR-correct NL, switch to a cookie-driven language and read it in the root layout to set `<html lang>`.

### Static assets under `public/`

| File | Purpose | Notes |
|---|---|---|
| `favicon.ico` | Browser tab icon | 32×32 multi-resolution ICO |
| `icon.png` | Modern favicon | 512×512 PNG; Next.js auto-discovers `app/icon.png` if placed there instead |
| `apple-touch-icon.png` | iOS home-screen icon | 180×180 PNG |
| `og-image.jpg` | Social share preview | 1200×630 JPG; should reproduce the hero brand moment with the wordmark + `Split the Bill Before Payment.` |
| `robots.txt` | Crawler directives | `User-agent: * / Allow: /`; reference `/sitemap.xml` |
| `sitemap.xml` | Search engine sitemap | Generated by `app/sitemap.ts` (preferred) or written by hand. List `/`, `/privacy`, `/terms` once those pages exist. |

### Expanded `metadata` export

Extend the `metadata` object in `app/layout.tsx` to include the OG image, Twitter card, and icon set:

```ts
export const metadata: Metadata = {
  metadataBase: new URL("https://dongypay.com"),
  title: "DongyPay | Split before payment",
  description:
    "Dongy is a dedicated split-before-payment platform for group dining. Guests scan, split, and pay their share directly — faster tables, fewer errors, more tips.",
  openGraph: {
    title: "Dongy — Split the Bill Before Payment",
    description:
      "Invite-only waitlist. A 6-month free pilot for selected restaurants and cafés.",
    url: "/",
    type: "website",
    siteName: "DongyPay",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Dongy — Split the Bill Before Payment" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dongy — Split the Bill Before Payment",
    description: "Invite-only waitlist. A 6-month free pilot for selected restaurants and cafés.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  alternates: { canonical: "/" },
};
```

### 404 / not-found page

Add `app/not-found.tsx` so the brand 404 is consistent with the landing page:

- Render the sticky nav so the user is not stranded.
- Centered, vertically padded section using the same `max-w-3xl` container.
- Headline: `Page not found.` (Section H2 styling: `text-4xl md:text-5xl font-semibold tracking-tight`).
- Body: `The link you followed may be broken, or the page may have moved.` (`text-base md:text-lg text-muted-foreground`).
- Primary CTA: gradient pill `btn-premium` linking to `/` with label `Back to home`.
- No footer or skip the footer — single-purpose page.

### `app/sitemap.ts`

Use the file-based sitemap generator so the sitemap stays in sync with routes:

```ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://dongypay.com";
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    // Add /privacy and /terms once those pages ship.
  ];
}
```

### `public/robots.txt`

```
User-agent: *
Allow: /

Sitemap: https://dongypay.com/sitemap.xml
```

## Implementation Blueprint for AI Code Tools

Use this prompt when asking an AI coding tool to recreate the site:

```text
Build a one-page DongyPay landing site on the following stack — these choices are fixed:

- Next.js 15 with the App Router and React Server Components, React 19, TypeScript.
- Tailwind CSS v4 via @tailwindcss/postcss. Tokens are CSS custom properties bridged to Tailwind utilities through @theme inline in app/globals.css. Include the full globals.css from this spec verbatim, including --popover and --destructive token pairs and the @theme inline map.
- shadcn-style components on Radix UI under components/ui. Generate at least Dialog, Button, Input, and Label.
- lucide-react icons, motion (Framer Motion's React package) for entrance animations, next/font/google for Inter, react-hook-form + zod + @hookform/resolvers for the waitlist form.
- Bun as the package manager.

Architecture:
- app/layout.tsx is a Server Component. It declares <html>, mounts <Providers>, exports the metadata object, and includes an inline pre-hydration script that sets the dark class on <html> from localStorage["dongy-theme"] or prefers-color-scheme to prevent theme flash.
- app/providers.tsx is "use client" and nests ThemeProvider > LanguageProvider > WaitlistProvider in that order.
- app/page.tsx is a Server Component composing the landing sections.
- Every landing component that reads context is "use client".

Page structure: sticky nav (logo + EN/NL segmented switcher + theme toggle + Join the Waitlist CTA), full-bleed image slideshow hero with three slides crossfading every 6 seconds and slider dots + prev/next buttons, intro section with three proof pills, dark theme-independent pain-points section with five cards on #061E14 background, how-it-works section anchored at id="how" with four cards each containing a distinct mini phone mockup (ScanMock, BillMock, SplitMock, PayMock — all hand-drawn in React/Tailwind, no images), benefits stat cards, target audience cards, large gradient CTA banner, multi-column footer with LinkedIn/Instagram/Twitter icons and Rotterdam contact, and a global waitlist modal opened by every primary CTA.

State: ThemeContext (persisted to localStorage["dongy-theme"], falls back to prefers-color-scheme, toggles dark class on <html>), LanguageContext (persisted to localStorage["dongy-lang"], EN default, dictionary-driven t(key)), WaitlistContext (single boolean, opens a Radix Dialog with react-hook-form + zod validation, mock async submit, success state).

Copy: take all copy verbatim from the "Exact Site Copy" section of DESIGN.md, both English and Dutch.

Build & deploy:
- next.config.ts must set output: "standalone" so the production bundle is a minimal Node server.
- Write a multi-stage Dockerfile: deps stage on oven/bun:1 doing bun install --frozen-lockfile, builder stage running bun run build, runner stage on node:20-alpine copying .next/standalone, .next/static, and public/. EXPOSE 3000. CMD ["node", "server.js"]. Run as a non-root user.
- Write a CircleCI config (.circleci/config.yml) with three jobs: verify (bun install, lint, typecheck), build-image (docker build + docker push to a private registry, tagged with $CIRCLE_SHA1), and deploy (manual approval, SSH to the production server, docker pull, docker compose up -d).
- Write a docker-compose.yaml that the production server uses: one service running the image on port 3000, environment variables loaded from an .env file at runtime, restart: unless-stopped.
- Do NOT add Vercel config, Cloudflare config, or any platform-specific adapters. The target is a self-hosted Linux server behind a reverse proxy.

Quality bar: the first viewport says "Split the Bill Before Payment", every primary CTA opens the same waitlist modal, EN/NL switching works and persists, light/dark switching works and persists with no flash on initial load, mobile card rows scroll horizontally without clipping, desktop card sections become clean grids, and shadcn primitives render correctly (verifies @theme inline + --popover + --destructive are wired).
```

## Deferred (Not in scope for v1)

The following are intentionally **out of scope for the initial launch** but documented so they are not forgotten. Each is linked from somewhere in the live page, so the v1 build must either ship a stub or wire the link gracefully.

### Legal pages

- **`/privacy` — Privacy Policy.** Linked from footer. v1 ships a minimal route at `app/privacy/page.tsx` rendering a placeholder: brand-consistent header/footer, an H1 `Privacy Policy`, and one paragraph: `Our full privacy policy is being finalized. For data requests in the meantime, contact hello@dongypay.com.` Replace with real content before any public marketing push or before processing real data at scale.
- **`/terms` — Terms of Service.** Same placeholder treatment as `/privacy`. Required before any paying customer (post-pilot) onboards.
- Both pages must use the same Nav and Footer as the landing page so the brand experience is continuous and the user is never stranded.

### Cookie consent banner

The site is EU-targeting and collects personal data (waitlist emails). A consent banner is **required by GDPR / ePrivacy** before:
- Any non-essential analytics script (Plausible self-hosted is essential-data only and may not need consent — verify before enabling).
- Any third-party embed or pixel.
- Any non-essential cookie set by the app.

v1 ships **no analytics, no third-party scripts, and no non-essential cookies** — the only client storage is `localStorage["dongy-theme"]` and `localStorage["dongy-lang"]`, both functional preferences exempt from consent. This is what keeps v1 compliant without a banner. The moment any of the above changes, ship a consent banner before deploying.

When the banner is added, the recommended shape:
- Sticky bottom-left card, `glass-card` styling, dismissible.
- Two buttons: `Accept all` (gradient pill) and `Only essential` (translucent pill).
- Decision persisted to `localStorage["dongy-consent"]` with a version number so future policy changes can re-prompt.
- Until consent is given, non-essential scripts must not load — gate them behind a `useConsent()` hook.

### Other deferred items

- Per-IP rate limiting on the waitlist Server Action (see "Waitlist Backend → Rate limiting").
- Standalone `/about`, `/for-restaurants`, `/for-customers` routes — currently anchor links to in-page sections.
- Cookie-driven SSR language switching — current implementation accepts a one-frame EN→NL flash on hydration.
- Sitemap entries for `/privacy` and `/terms` (add when those pages graduate from placeholder).

## Quality Checklist

Before considering the recreation complete:

Visual / behavior:
- The first viewport clearly says `Split the Bill Before Payment`.
- The hero uses real imagery with readable white text over a dark overlay; the text re-animates on each slide change.
- Every primary CTA opens the same waitlist dialog.
- EN/NL language switching works and persists.
- Light/dark theme switching works and persists. **No flash of the wrong theme on first paint** (the inline pre-hydration script is present in `app/layout.tsx`).
- Mobile card rows scroll horizontally without clipping text.
- Desktop card sections become clean grids using the breakpoints in the "Grid breakpoints by section" table.
- The how-it-works section shows four distinct mini phone UIs (`ScanMock`, `BillMock`, `SplitMock`, `PayMock`), not placeholder boxes and not a single repeated mockup.
- Pain Points renders identical in light and dark mode (theme-independent).
- Text has sufficient contrast in both themes.
- The footer includes logo, navigation, legal, contact, LinkedIn/Instagram/Twitter icons, and copyright.
- The waitlist modal validation errors render in red (proves `--destructive` token is wired). The modal background is opaque (proves `--popover` is wired).

Stack / build:
- `next.config.ts` has `output: "standalone"`.
- `next build` succeeds. `bun run typecheck` and `bun run lint` are clean.
- `docker build .` produces an image. `docker run -p 3000:3000 <image>` serves the page on `http://localhost:3000`.
- The image runs as a non-root user.
- CircleCI config builds, pushes, and (on manual approval) deploys.
- The production server runs the container behind a TLS-terminating reverse proxy. No Vercel or Cloudflare adapters in the codebase.
