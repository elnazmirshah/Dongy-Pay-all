import Image from "next/image";

// Original supplied artwork, kept unmodified. Its dark lettering uses a
// light surface when the website is in dark mode.
export function UploadedLogo({ className = "", tagline = false }: { className?: string; tagline?: boolean }) {
  return (
    <span className={"inline-flex max-w-full shrink-0 flex-col items-start justify-center gap-1 " + className}>
      <span className="inline-flex max-w-full w-full rounded-md dark:bg-[#f7faf8] dark:px-1.5 dark:py-1">
        <Image src="/brand/logo-dongy-original.svg" alt="Dongy" width={2172} height={569} unoptimized className="block h-auto w-full max-w-full" />
      </span>
      {tagline && <span className="text-[9px] font-semibold uppercase leading-tight tracking-[.12em] text-muted-foreground">Split. Pay. Enjoy together.</span>}
    </span>
  );
}
