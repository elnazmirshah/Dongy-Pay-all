import { SolutionsSection } from "@/components/landing/Solutions";
import { Faq } from "@/components/landing/Faq";
import type { Metadata } from "next";
import { Benefits } from "@/components/landing/Benefits";
import { CtaBanner } from "@/components/landing/CtaBanner";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Intro } from "@/components/landing/Intro";
import { Nav } from "@/components/landing/Nav";
import { PainPoints } from "@/components/landing/PainPoints";
import { TargetAudience } from "@/components/landing/TargetAudience";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@type":"WebSite",name:"DongyPay",url:"https://dongypay.com/",inLanguage:["en","nl"]})}} />
        <Hero />
        <Intro />
        <SolutionsSection />
        <PainPoints />
        <HowItWorks />
        <Benefits />
        <TargetAudience />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
