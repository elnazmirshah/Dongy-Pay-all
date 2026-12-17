// components/brand/Brand.tsx
// Dongy brand mark + wordmark.
// The mark geometry comes from the official logo file (public/brand/dongy-mark.svg).
// Wordmark letters take fill from `currentColor`; the pie and wedge use the brand
// tokens `--brand-pie` / `--brand-wedge` so both adapt to light and dark themes.

import * as React from "react";

type IconProps = {
  size?: number;
  className?: string;
  pieColor?: string;
  wedgeColor?: string;
};

/** Official mark: three-quarter pie (dark green) + lifted slice (light green). */
const MARK_PIE_D =
  "M 290 50 L 232 249 Q 229 260 240 266 L 454 221 A 223.6 223.6 0 1 1 290 50 Z";

const MARK_WEDGE_D =
  "M 331 20 Q 328 22 326 34 L 270 226 Q 269 230 274 229 L 481 184 Q 486 182 484 173 A 210.9 210.9 0 0 0 343 20 L 331 20 Z";

/**
 * The wordmark ships as artwork, not as traced paths. Each asset is split into
 * two alpha masks by colour — the dark letterforms and the light-green accents
 * (the lifted slice, and the dots in the tagline). Painting each mask with its
 * own colour keeps the official shapes pixel-exact while still letting the
 * letters follow `currentColor` on light and dark backgrounds.
 */
const WORDMARK_ART = {
  fg: "/brand/wordmark-fg.png",
  accent: "/brand/wordmark-accent.png",
  ratio: 2076 / 500,
};

const TAGLINE_ART = {
  fg: "/brand/tagline-fg.png",
  accent: "/brand/tagline-accent.png",
  ratio: 1313 / 54,
};

const BRAND_PIE = "var(--brand-pie, #05584c)";
const BRAND_WEDGE = "var(--brand-wedge, #57b25a)";

/** Icon-only mark (pie + lifted wedge), matching the official logo file. */
export function BrandIcon({
  size = 36,
  className,
  pieColor = BRAND_PIE,
  wedgeColor = BRAND_WEDGE,
}: IconProps) {
  return (
    <span
      className={className}
      style={{ display: "inline-block", width: size, height: size, lineHeight: 0 }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 500 500" width={size} height={size}>
        <path d={MARK_PIE_D} fill={pieColor} />
        <path d={MARK_WEDGE_D} fill={wedgeColor} />
      </svg>
    </span>
  );
}

type LogotypeProps = {
  size?: number;          // pixel height of the wordmark
  tagline?: boolean;      // render "SPLIT · PAY · ENJOY TOGETHER" below
  className?: string;
  wedgeColor?: string;
};

function maskStyle(url: string): React.CSSProperties {
  const mask = `url(${url}) left center / contain no-repeat`;
  return {
    position: "absolute",
    inset: 0,
    WebkitMask: mask,
    mask,
  } as React.CSSProperties;
}

type Art = { fg: string; accent: string; ratio: number };

function ArtLayer({
  art,
  height,
  wedgeColor,
  label,
}: {
  art: Art;
  height: number;
  wedgeColor: string;
  label?: string;
}) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{
        position: "relative",
        display: "block",
        height,
        width: height * art.ratio,
        lineHeight: 0,
      }}
    >
      <span aria-hidden="true" style={{ ...maskStyle(art.fg), backgroundColor: "currentColor" }} />
      <span aria-hidden="true" style={{ ...maskStyle(art.accent), backgroundColor: wedgeColor }} />
    </span>
  );
}

/**
 * Full "DONGY" logotype with the embedded pie-O + wedge.
 * With `tagline`, "SPLIT. PAY. ENJOY TOGETHER." sits below. The tagline is a
 * separate asset rather than part of one lockup image so it can be set larger
 * than its native proportion, which is too small to read at nav/footer sizes.
 */
export function BrandLogotype({
  size = 28,
  tagline = false,
  className,
  wedgeColor = BRAND_WEDGE,
}: LogotypeProps) {
  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: size * 0.34,
        verticalAlign: "middle",
      }}
    >
      <ArtLayer art={WORDMARK_ART} height={size} wedgeColor={wedgeColor} label="Dongy" />
      {tagline && (
        <ArtLayer art={TAGLINE_ART} height={size * 0.2} wedgeColor={wedgeColor} />
      )}
    </span>
  );
}

type WatermarkProps = {
  className?: string;
  /** Any CSS length — the watermark keeps the lockup's aspect ratio. */
  width?: string | number;
  opacity?: number;
  style?: React.CSSProperties;
};

/**
 * Large decorative lockup used as a background watermark.
 * The official lockup art is applied as a CSS mask so it picks up
 * `currentColor` and stays legible in both themes.
 */
export function BrandWatermark({
  className,
  width = "min(90%, 900px)",
  opacity = 0.05,
  style,
}: WatermarkProps) {
  const mask = "url(/brand/dongy-lockup-mask.png) center / contain no-repeat";
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        width,
        aspectRatio: "2076 / 614",
        opacity,
        backgroundColor: "currentColor",
        WebkitMask: mask,
        mask,
        pointerEvents: "none",
        ...style,
      }}
    />
  );
}
