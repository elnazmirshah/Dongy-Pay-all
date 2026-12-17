"use client";

import * as React from "react";

type SharedProps = {
  title: React.ReactNode;
  body: React.ReactNode;
  delay?: number;
  className?: string;
  titleClassName?: string;
  bodyClassName?: string;
  topAccent?: boolean;
};

type MediaProps = SharedProps & {
  layout: "media";
  media: React.ReactNode;
  badge?: React.ReactNode;
  header?: never;
};

type StackedProps = SharedProps & {
  layout?: "stacked";
  header?: React.ReactNode;
  media?: never;
  badge?: never;
};

export type FeatureCardProps = MediaProps | StackedProps;

const TOP_ACCENT_BG =
  "linear-gradient(90deg, transparent, color-mix(in oklab, var(--primary-glow) 80%, transparent), transparent)";

export function FeatureCard(props: FeatureCardProps) {
  const {
    title,
    body,
    className,
    titleClassName,
    bodyClassName,
    topAccent,
  } = props;

  const frame =
    className ??
    "h-full w-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm";

  const titleSize =
    props.layout === "media" ? "text-lg sm:text-xl" : "text-base sm:text-lg";

  return (
    <div
      className={`relative ${frame}`}
    >
      {topAccent && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: TOP_ACCENT_BG }}
        />
      )}

      {props.layout === "media" ? (
        <>
          <div className="relative min-h-[310px] bg-gradient-to-br from-accent/40 via-background to-accent/60">
            {props.badge}
            <div className="flex min-h-[310px] items-center justify-center px-3 pt-10 pb-4">
              {props.media}
            </div>
          </div>
          <div className="p-5 sm:p-6">
            <h3 className={`font-semibold ${titleSize} ${titleClassName ?? ""}`}>
              {title}
            </h3>
            <p
              className={`mt-2 break-words text-[13px] leading-relaxed sm:text-sm ${
                bodyClassName ?? "text-muted-foreground"
              }`}
            >
              {body}
            </p>
          </div>
        </>
      ) : (
        <div className="p-5 sm:p-6">
          {props.header}
          <h3 className={`font-semibold ${titleSize} ${titleClassName ?? ""}`}>
            {title}
          </h3>
          <p
            className={`mt-2 text-[13px] leading-relaxed sm:text-sm ${
              bodyClassName ?? "text-muted-foreground"
            }`}
          >
            {body}
          </p>
        </div>
      )}
    </div>
  );
}
