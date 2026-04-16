import { AboutSnippet } from "@/components/AboutSnippet";
import { CtaBanner } from "@/components/CtaBanner";
import { Hero } from "@/components/Hero";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { PortfolioShowcase } from "@/components/PortfolioShowcase";
import { ServicesSection } from "@/components/ServicesSection";
import { TeamSection } from "@/components/TeamSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { WhyChooseUs } from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <MarqueeStrip />
      <AboutSnippet />
      <ServicesSection />
      <PortfolioShowcase />
      <WhyChooseUs />
      <TeamSection />
      <TestimonialsSection />
      <CtaBanner />
    </main>
  );
}
