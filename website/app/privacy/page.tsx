import type { Metadata } from "next";
import { LegalContent } from "@/components/landing/LegalContent";
import { Footer } from "@/components/landing/Footer";
import { Nav } from "@/components/landing/Nav";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className="mx-auto max-w-3xl px-6 py-24 md:py-32">
        <LegalContent kind="privacy" />
      </main>
      <Footer />
    </>
  );
}
