const TESTIMONIALS = [
  {
    quote:
      "The brand shoot transformed our identity—bold, refined, and ready for the spotlight.",
    name: "Arjun Mehta",
    company: "Nexus Brands",
    initials: "AM",
  },
  {
    quote:
      "The fashion editorial exceeded expectations—luxurious, precise, and beautifully lit.",
    name: "Natasha Silva",
    company: "Silk & Co Fashion",
    initials: "NS",
  },
  {
    quote:
      "The best corporate photography we've had—credible, warm, and effortlessly professional.",
    name: "Roshan De Mel",
    company: "Apex Corporate",
    initials: "RD",
  },
] as const;

export function TestimonialsSection() {
  return (
    <section
      id="client-stories"
      className="scroll-mt-28 bg-[#111111] py-16 sm:py-20 lg:py-28"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Kind Words
          </p>
          <h2
            id="testimonials-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            What Our Clients Say
          </h2>
        </div>

        <ul className="mt-14 grid list-none grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
          {TESTIMONIALS.map((t) => (
            <li key={t.name}>
              <figure className="flex h-full flex-col rounded-2xl border-l-4 border-yellow-600 bg-[#1A1A1A] p-6 shadow-lg shadow-yellow-600/15 sm:p-7">
                <blockquote className="flex flex-1 flex-col">
                  <span
                    className="font-serif text-6xl leading-none text-[#D4AF37] sm:text-7xl"
                    aria-hidden
                  >
                    &ldquo;
                  </span>
                  <p className="mt-2 text-pretty text-base leading-relaxed text-stone-200 [font-family:var(--font-logo-serif),ui-serif,Georgia,serif] sm:text-[1.05rem]">
                    {t.quote}
                  </p>
                </blockquote>
                <div
                  className="my-6 h-px w-full bg-gradient-to-r from-yellow-600/55 via-yellow-600/25 to-transparent"
                  aria-hidden
                />
                <figcaption className="flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#141414] text-sm font-semibold tracking-tight text-[#D4AF37] shadow-[inset_0_0_0_1px_rgba(212,175,55,0.15)]"
                    aria-hidden
                  >
                    {t.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold leading-snug text-white">{t.name}</p>
                    <p className="mt-0.5 text-sm font-medium text-[#D4AF37] sm:text-base">
                      {t.company}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
