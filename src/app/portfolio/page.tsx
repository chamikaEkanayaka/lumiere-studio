import type { Metadata } from "next";
import Link from "next/link";
import { PortfolioPageContent } from "@/components/portfolio/PortfolioPageContent";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected brand, fashion, corporate, and product work by Lumière Studio — Colombo.",
};

export default function PortfolioPage() {
  return (
    <main className="flex flex-1 flex-col bg-[#080808]">
      <header className="border-b border-yellow-600/20 bg-[#111111] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Our Work
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Portfolio
          </h1>
          <p className="mt-5 text-pretty text-base text-stone-400 sm:text-lg">
            A curated look at campaigns, editorials, and stills—each frame built
            for clarity, mood, and brand truth.
          </p>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl px-6 py-14 sm:py-16 lg:py-20">
        <PortfolioPageContent />
      </div>

      <section className="border-t border-yellow-600/20 bg-[#111111] py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Want this level of craft for your brand?
          </h2>
          <p className="mt-4 text-stone-400">
            Share your brief, timeline, and references—we will propose a scope
            that fits.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            <Link
              href="/contact"
              className="inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-md bg-gradient-to-b from-amber-400 to-amber-600 px-8 py-3 text-base font-semibold text-[#080808] shadow-lg shadow-yellow-600/35 transition-[filter] hover:brightness-105 sm:w-auto"
            >
              Book a Shoot
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-md border border-amber-500/85 px-8 py-3 text-base font-semibold text-amber-400 transition-colors hover:border-amber-400 hover:bg-amber-500/10 hover:text-amber-300 sm:w-auto"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
