import type { Metadata } from "next";
import { CardFees } from "@/components/landing/CardFees";
import { Footer } from "@/components/landing/Footer";
import { Nav } from "@/components/landing/Nav";

export const metadata: Metadata = {
  title: "Card fees",
  description:
    "Card fees explained: the fee per transaction by card type and region (NL domestic, EU/EEA, outside EU).",
  alternates: { canonical: "/pricing/card-fees" },
};

export default function CardFeesPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <CardFees />
      </main>
      <Footer />
    </>
  );
}
