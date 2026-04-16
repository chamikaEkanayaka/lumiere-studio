const FEATURES = [
  {
    icon: "🏆",
    title: "Award Winning Work",
    description: "Recognized by international creative bodies",
  },
  {
    icon: "🎬",
    title: "Cinematic Quality",
    description: "Hollywood grade equipment and techniques",
  },
  {
    icon: "🤝",
    title: "White Glove Service",
    description: "Dedicated creative director per project",
  },
  {
    icon: "⚡",
    title: "Fast Turnaround",
    description: "Premium quality delivered on time always",
  },
] as const;

export function WhyChooseUs() {
  return (
    <section
      className="bg-[#111111] py-16 sm:py-20 lg:py-28"
      aria-labelledby="why-choose-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Why Lumière
          </p>
          <h2
            id="why-choose-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            The Lumière Difference
          </h2>
        </div>

        <ul className="mt-14 grid list-none grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
          {FEATURES.map((item) => (
            <li key={item.title}>
              <article className="group flex h-full flex-col gap-5 rounded-2xl border border-transparent bg-[#1A1A1A] p-6 transition duration-300 hover:border-yellow-600/50 hover:shadow-lg hover:shadow-yellow-600/20 sm:p-8">
                <div className="flex gap-5">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-yellow-600 bg-[#141414] text-2xl leading-none shadow-[inset_0_0_0_1px_rgba(212,175,55,0.12)] transition duration-300 group-hover:shadow-[0_0_20px_-4px_rgba(212,175,55,0.35)]"
                    aria-hidden
                  >
                    <span className="select-none">{item.icon}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold leading-snug text-white sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-pretty text-sm leading-relaxed text-stone-400 sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
