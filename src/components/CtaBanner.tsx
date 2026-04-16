import Image from "next/image";
import Link from "next/link";
import { CtaBannerParticles } from "./CtaBannerParticles";

export function CtaBanner() {
  return (
    <section
      className="relative w-full overflow-hidden py-20 sm:py-24 lg:py-32"
      aria-labelledby="cta-heading"
    >
      <div className="absolute inset-0">
        <Image
          src="/Images/CtaBannerBackground.png"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority={false}
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(0,0,0,0.80)" }}
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.1)_0%,transparent_60%)]"
          aria-hidden
        />
        <CtaBannerParticles />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-black/40 px-4 py-2 text-xs font-medium tracking-wide text-amber-400/95 shadow-sm backdrop-blur-sm sm:text-sm">
          <span className="text-[#D4AF37]" aria-hidden>
            ◆
          </span>
          Limited Bookings Available
        </p>

        <h2
          id="cta-heading"
          className="mt-8 text-balance text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
        >
          Ready to Elevate Your Brand?
        </h2>

        <p className="mt-5 max-w-xl text-pretty text-base text-stone-400 sm:text-lg">
          Let&apos;s craft imagery that feels cinematic, intentional, and unmistakably yours.
        </p>

        <div className="mt-10 flex w-full max-w-md flex-col gap-4 sm:max-w-none sm:flex-row sm:justify-center sm:gap-5">
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-gradient-to-b from-amber-400 to-amber-600 px-8 py-3 text-base font-semibold text-[#080808] shadow-lg shadow-yellow-600/40 transition-[filter,box-shadow] hover:brightness-105"
          >
            Book a Shoot
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/85 bg-transparent px-8 py-3 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/5"
          >
            View Portfolio
          </Link>
        </div>

        <p className="mt-12 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-[#D4AF37]/95 sm:text-sm">
          <a
            href="mailto:hello@lumierestudio.lk"
            className="transition-colors hover:text-amber-300"
          >
            hello@lumierestudio.lk
          </a>
          <span className="text-[#D4AF37]/50" aria-hidden>
            |
          </span>
          <a
            href="tel:+94778901234"
            className="transition-colors hover:text-amber-300"
          >
            +94 77 890 1234
          </a>
        </p>
      </div>
    </section>
  );
}
