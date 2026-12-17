"use client";

import { Analytics } from "@/components/landing/Analytics";
import { LanguageProvider } from "@/components/landing/LanguageContext";
import { WaitlistProvider } from "@/components/landing/WaitlistContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
      <LanguageProvider>
        <WaitlistProvider>{children}<Analytics /></WaitlistProvider>
      </LanguageProvider>
  );
}
