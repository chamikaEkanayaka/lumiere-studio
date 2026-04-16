import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Brand photography, video, visual branding, social content, fashion, and corporate imagery—Lumière Studio, Colombo.",
};

export default function ServicesPage() {
  return (
    <main className="flex flex-1 flex-col bg-[#080808]">
      <header className="border-b border-yellow-600/20 bg-[#111111] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            What We Do
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Our Creative Services
          </h1>
          <p className="mt-5 text-pretty text-base text-stone-400 sm:text-lg">
            End-to-end creative production—still and motion—so your brand looks
            as considered in the boardroom as it does in the feed.
          </p>
        </div>

        <nav
          className="mx-auto mt-12 max-w-7xl px-6"
          aria-label="Jump to service"
        >
          <ul className="flex flex-wrap justify-center gap-x-2 gap-y-2 text-sm text-stone-500">
            {SERVICES.map((s, i) => (
              <li key={s.slug} className="flex items-center gap-2">
                {i > 0 ? (
                  <span className="text-[#D4AF37]/40" aria-hidden>
                    ◆
                  </span>
                ) : null}
                <a
                  href={`#${s.slug}`}
                  className="rounded-md px-2 py-1 text-[#D4AF37]/90 transition-colors hover:bg-white/5 hover:text-amber-300"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="divide-y divide-white/5">
        {SERVICES.map((service, index) => {
          const imageOnRight = index % 2 === 1;
          return (
            <section
              key={service.slug}
              id={service.slug}
              className="scroll-mt-28 py-16 sm:py-20 lg:py-24"
            >
              <div className="mx-auto max-w-7xl px-6">
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <div
                    className={`relative min-h-[240px] overflow-hidden rounded-2xl border border-yellow-600/25 shadow-lg shadow-yellow-900/20 sm:min-h-[320px] lg:min-h-[400px] ${
                      imageOnRight ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      unoptimized
                    />
                  </div>

                  <div
                    className={`min-w-0 ${imageOnRight ? "lg:order-1" : ""}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 text-[#D4AF37]">
                        <ServiceIcon slug={service.slug} className="h-10 w-10" />
                      </div>
                      <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl [font-family:var(--font-logo-serif),ui-serif,Georgia,serif]">
                        {service.title}
                      </h2>
                    </div>
                    <p className="mt-5 text-base leading-relaxed text-stone-300 sm:text-lg">
                      {service.intro}
                    </p>
                    {service.body ? (
                      <p className="mt-4 text-base leading-relaxed text-stone-400">
                        {service.body}
                      </p>
                    ) : null}

                    <div className="mt-8 rounded-2xl border border-yellow-600/20 bg-[#111111]/80 p-6">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                        What you get
                      </h3>
                      <ul className="mt-4 space-y-2 text-sm text-stone-300 sm:text-base">
                        {service.deliverables.map((line) => (
                          <li key={line} className="flex gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
                        Ideal for
                      </h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {service.idealFor.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-stone-300 sm:text-sm"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-10 flex flex-wrap gap-4">
                      <Link
                        href="/contact"
                        className="inline-flex min-h-11 items-center justify-center rounded-md bg-gradient-to-b from-amber-400 to-amber-600 px-6 py-2.5 text-sm font-semibold text-[#080808] shadow-lg shadow-yellow-600/30 transition-[filter] hover:brightness-105"
                      >
                        Book a Shoot
                      </Link>
                      <Link
                        href="/portfolio"
                        className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/70 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                      >
                        View Portfolio
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="border-t border-yellow-600/20 bg-[#111111] py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Not sure where to start?
          </h2>
          <p className="mt-4 text-stone-400">
            Tell us about your brand and timeline—we will recommend a scope
            that fits.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-md border border-amber-500/85 px-8 py-3 text-sm font-semibold text-amber-400 transition-colors hover:border-amber-400 hover:bg-amber-500/10 hover:text-amber-300"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  );
}
