import Image from "next/image";
import Link from "next/link";
import { HeroParticles } from "./HeroParticles";

const STATS = [
  { label: "200+ Projects Completed" },
  { label: "8+ Years Experience" },
  { label: "50+ Happy Clients" },
] as const;

export function Hero() {
  return (
    <section
      className="relative -mt-16 flex min-h-screen flex-col items-center justify-center overflow-hidden pt-16 sm:-mt-[4.25rem] sm:pt-[4.25rem]"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0">
        <Image
          src="/Images/HeroBackground.png"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(0,0,0,0.75)" }}
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[rgba(212,175,55,0.08)] via-transparent to-transparent"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_100%,rgba(212,175,55,0.06)_0%,transparent_55%)]"
          aria-hidden
        />
        <HeroParticles />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-6 py-16 text-center sm:py-20">
        <p className="mb-8 inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-black/35 px-4 py-2 text-xs font-medium tracking-wide text-amber-400/95 shadow-sm backdrop-blur-sm sm:text-sm">
          <span aria-hidden>✨</span>
          Premium Photography &amp; Visual Branding
        </p>

        <h1
          id="hero-heading"
          className="max-w-4xl text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          <span className="block">We Don&apos;t Just Capture Moments.</span>
          <span className="mt-2 block bg-gradient-to-r from-[#e8c547] via-[#d4af37] to-[#c9a227] bg-clip-text text-transparent">
            We Craft Legacies.
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-pretty text-base text-stone-400 sm:text-lg">
          Elegant visual storytelling for brands that demand more than ordinary.
        </p>

        <div className="mt-10 flex w-full max-w-md flex-col gap-4 sm:max-w-none sm:flex-row sm:justify-center sm:gap-5">
          <Link
            href="/portfolio"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-gradient-to-b from-amber-400 to-amber-600 px-8 py-3 text-base font-semibold text-[#080808] shadow-lg shadow-yellow-600/40 transition-[filter,box-shadow] hover:brightness-105"
          >
            View Our Work
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/80 bg-transparent px-8 py-3 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/5"
          >
            Get In Touch
          </Link>
        </div>

        <ul
          className="mt-14 flex w-full max-w-2xl list-none flex-col items-center sm:mt-16 sm:flex-row sm:justify-center"
        >
          {STATS.map((item, index) => (
            <li
              key={item.label}
              className="flex w-full flex-col items-center sm:w-auto sm:flex-row sm:items-center"
            >
              {index > 0 ? (
                <>
                  <span
                    className="my-4 block h-px w-full max-w-xs bg-gradient-to-r from-transparent via-amber-600/45 to-transparent sm:hidden"
                    aria-hidden
                  />
                  <span
                    className="mx-6 hidden h-10 w-px shrink-0 bg-gradient-to-b from-transparent via-amber-600/50 to-transparent sm:block lg:mx-8"
                    aria-hidden
                  />
                </>
              ) : null}
              <span className="text-center text-sm font-medium text-stone-300 sm:text-nowrap sm:text-base">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
