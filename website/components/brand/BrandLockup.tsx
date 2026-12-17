// components/brand/BrandLockup.tsx
// Brand icon + wordmark, paired side-by-side at matched proportions.
// Tagline sits beneath the wordmark column when enabled.

import * as React from "react";
import { BrandIcon, BrandLogotype } from "./Brand";

type LockupProps = {
  iconSize?: number;       // px height of the pie mark
  wordmarkSize?: number;   // px height of the "DONGY" wordmark
  tagline?: boolean;
  className?: string;
  pieColor?: string;
  wedgeColor?: string;
};

export function BrandLockup({
  iconSize = 38,
  wordmarkSize,
  tagline = false,
  className,
  pieColor,
  wedgeColor,
}: LockupProps) {
  return (
    <span
      className={className}
      style={{ display: "inline-flex", alignItems: "center", gap: 12 }}
    >
      <BrandIcon size={iconSize} pieColor={pieColor} wedgeColor={wedgeColor} />
      <BrandLogotype size={wordmarkSize ?? 32} tagline={tagline} wedgeColor={wedgeColor} />
    </span>
  );
}
