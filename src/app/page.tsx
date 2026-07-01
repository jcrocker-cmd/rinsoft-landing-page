import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Modules from "@/components/Modules";
import DemoBanner from "@/components/DemoBanner";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Features />
      <Modules />
      <DemoBanner />
      <Pricing />
      <FAQ />
      <CTA />
    </main>
  );
}
