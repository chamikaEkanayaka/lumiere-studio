import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Lumière Studio — premium photography and visual branding from Colombo since 2018.",
};

const VALUES = [
  {
    title: "Intention over noise",
    body: "We do not chase trends for their own sake. Every frame earns its place in the story you are telling.",
  },
  {
    title: "Cinema-grade craft",
    body: "Lighting, color, and motion are treated with the same rigor whether the output is a billboard or a reel.",
  },
  {
    title: "Partnership, not vendor handoffs",
    body: "You get a senior-led team in the room from treatment to delivery—clear communication, fewer surprises.",
  },
] as const;

const STATS = [
  { value: "200+", label: "Projects delivered" },
  { value: "8+", label: "Years in practice" },
  { value: "50+", label: "Happy clients" },
] as const;

export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col bg-[#080808]">
      <header className="border-b border-yellow-600/20 bg-[#111111] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            About Lumière
          </p>
          <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl [font-family:var(--font-logo-serif),ui-serif,Georgia,serif]">
            Crafting Visual Stories Since 2018
          </h1>
          <p className="mt-6 text-pretty text-base leading-relaxed text-stone-400 sm:text-lg">
            We are a Colombo-based creative studio for brands that want imagery
            and motion that feels authored—never accidental, never generic.
          </p>
        </div>
      </header>

      <section className="border-b border-white/5 py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Our story
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-stone-300 sm:text-lg">
            <p>
              Lumière began with a simple belief: in a crowded feed,{" "}
              <span className="text-[#f5f0e8]">
                attention goes to work that is deliberate
              </span>
              . We built a practice around photography, film, and art direction
              that holds up at full bleed—whether you are launching a product,
              reframing a brand, or documenting the people behind it.
            </p>
            <p>
              Today we partner with founders, marketing teams, and agencies
              across fashion, corporate, and consumer brands. From first mood
              board to final master files, we keep creative and production under
              one roof so your visuals stay coherent across every channel.
            </p>
            <p>
              Based in{" "}
              <span className="text-[#f5f0e8]">Colombo 03</span>, we work with
              clients locally and internationally—on set, on location, and in the
              edit suite—with the same standard of finish every time.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-white/5 bg-[#111111] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 w-full max-w-xl justify-self-center lg:order-1 lg:justify-self-start">
            <div
              className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_50%,rgba(212,175,55,0.18)_0%,transparent_65%)] blur-2xl"
              aria-hidden
            />
            <div className="relative overflow-hidden rounded-2xl border border-yellow-600/45 shadow-[0_0_48px_-12px_rgba(212,175,55,0.22)]">
              <Image
                src="/Images/AboutSnippet.png"
                alt="Lumière Studio — creative direction and photography on set"
                width={1200}
                height={900}
                className="h-auto w-full object-cover"
                sizes="(min-width: 1024px) 45vw, 100vw"
                priority
              />
            </div>
            <div className="absolute right-4 top-4 z-10 rounded-md bg-gradient-to-b from-amber-400 to-amber-600 px-3 py-1.5 text-xs font-bold tracking-wide text-[#080808] shadow-lg sm:right-5 sm:top-5 sm:text-sm">
              Est. 2018
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              How we work
            </h2>
            <p className="mt-5 text-base leading-relaxed text-stone-400 sm:text-lg">
              Every engagement starts with clarity—goals, audience, and the
              feeling you want people to walk away with. We translate that into
              treatments, shot lists, and schedules that respect your timeline
              without compromising the work.
            </p>
            <ul className="mt-8 space-y-3 text-[#D4AF37]" role="list">
              <li className="flex gap-3 text-sm font-medium sm:text-base">
                <span aria-hidden>◆</span>
                <span>Award-winning creative team</span>
              </li>
              <li className="flex gap-3 text-sm font-medium sm:text-base">
                <span aria-hidden>◆</span>
                <span>International brand experience</span>
              </li>
              <li className="flex gap-3 text-sm font-medium sm:text-base">
                <span aria-hidden>◆</span>
                <span>End-to-end visual solutions</span>
              </li>
            </ul>
            <div className="mt-10">
              <Link
                href="/#team"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-amber-500/85 px-6 py-2.5 text-sm font-semibold text-amber-400 transition-colors hover:border-amber-400 hover:bg-amber-500/10 hover:text-amber-300"
              >
                Meet the team
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Principles
            </h2>
            <p className="mt-4 text-2xl font-bold text-white sm:text-3xl">
              What guides every project
            </p>
          </div>
          <ul className="mt-14 grid list-none gap-8 md:grid-cols-3 md:gap-8">
            {VALUES.map((v) => (
              <li
                key={v.title}
                className="rounded-2xl border border-yellow-600/20 bg-[#1A1A1A] p-6 sm:p-8"
              >
                <h3 className="text-lg font-bold text-white sm:text-xl">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-400 sm:text-base">
                  {v.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-white/5 bg-[#111111] py-14 sm:py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-stretch justify-center gap-10 px-6 sm:flex-row sm:items-center sm:gap-0 sm:divide-x sm:divide-yellow-600/25">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className="flex flex-1 flex-col items-center text-center sm:px-6"
            >
              {i > 0 ? (
                <div
                  className="mb-6 h-px w-16 bg-gradient-to-r from-transparent via-yellow-600/40 to-transparent sm:hidden"
                  aria-hidden
                />
              ) : null}
              <p className="text-3xl font-bold tabular-nums text-[#D4AF37] sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-2 text-sm text-stone-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-yellow-600/20 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Ready to build something worth seeing?
          </h2>
          <p className="mt-4 text-stone-400">
            Tell us about your brand, timeline, and where this work needs to
            live—we will take it from there.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            <Link
              href="/contact"
              className="inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-md bg-gradient-to-b from-amber-400 to-amber-600 px-8 py-3 text-base font-semibold text-[#080808] shadow-lg shadow-yellow-600/35 transition-[filter] hover:brightness-105 sm:w-auto"
            >
              Book a Shoot
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-md border border-white/75 px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-white/5 sm:w-auto"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
