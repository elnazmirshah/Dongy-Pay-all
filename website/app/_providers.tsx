"use client";

import { Analytics } from "@/components/landing/Analytics";
import { LanguageProvider } from "@/components/landing/LanguageContext";
import { ThemeProvider } from "@/components/landing/ThemeContext";
import { WaitlistProvider } from "@/components/landing/WaitlistContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <WaitlistProvider>{children}<Analytics /></WaitlistProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
