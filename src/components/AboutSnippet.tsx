import Image from "next/image";
import Link from "next/link";

const HIGHLIGHTS = [
  "Award Winning Creative Team",
  "International Brand Experience",
  "End to End Visual Solutions",
] as const;

export function AboutSnippet() {
  return (
    <section
      className="bg-[#080808] py-16 sm:py-20 lg:py-28"
      aria-labelledby="about-snippet-heading"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <div className="flex flex-col justify-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            About Lumière
          </p>
          <h2
            id="about-snippet-heading"
            className="mt-4 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.5rem] lg:leading-tight"
          >
            Crafting Visual Stories Since 2018
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-stone-400 sm:text-lg">
            <p>
              Since 2018, we have built a practice around one conviction:
              imagery should feel intentional. We collaborate with brands that
              care how light falls, how color reads, and how a moment lands with
              an audience.
            </p>
            <p>
              Our team pairs award-winning craft with international campaign
              experience—guiding projects from first concept through final
              delivery—so the work stays cohesive, cinematic, and unmistakably
              yours.
            </p>
          </div>
          <ul className="mt-8 space-y-3 text-[#D4AF37]" role="list">
            {HIGHLIGHTS.map((line) => (
              <li
                key={line}
                className="flex gap-3 text-sm font-medium leading-snug sm:text-base"
              >
                <span className="mt-0.5 shrink-0 opacity-90" aria-hidden>
                  ◆
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Link
              href="/about"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-amber-500/85 px-6 py-2.5 text-sm font-semibold text-amber-400 transition-colors hover:border-amber-400 hover:bg-amber-500/10 hover:text-amber-300 sm:text-base"
            >
              Our Full Story
            </Link>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="relative w-full max-w-xl">
            <div
              className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_50%,rgba(212,175,55,0.2)_0%,transparent_65%)] blur-2xl"
              aria-hidden
            />
            <div className="relative">
              <div
                className="overflow-hidden rounded-2xl border border-yellow-600/50 shadow-[0_0_48px_-12px_rgba(212,175,55,0.28)]"
              >
                <Image
                  src="/Images/AboutSnippet.png"
                  alt="Lumière Studio at work — creative direction and photography"
                  width={1200}
                  height={900}
                  className="h-auto w-full object-cover"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                />
              </div>
              <div className="absolute right-4 top-4 z-10 rounded-md bg-gradient-to-b from-amber-400 to-amber-600 px-3 py-1.5 text-xs font-bold tracking-wide text-[#080808] shadow-lg shadow-amber-900/30 sm:right-5 sm:top-5 sm:px-3.5 sm:text-sm">
                Est. 2018
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
