import { FeeCalculator, SavingsCalculator } from "@/components/landing/Calculators";
import type { Metadata } from "next";
import { Footer } from "@/components/landing/Footer";
import { Nav } from "@/components/landing/Nav";
import { PricingBase } from "@/components/landing/PricingBase";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing: a monthly platform fee plus a small fixed fee per transaction. Card fees are separate and depend on the card.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <PricingBase />
        <FeeCalculator />
        <SavingsCalculator />
      </main>
      <Footer />
    </>
  );
}
