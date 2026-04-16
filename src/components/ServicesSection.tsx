import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { ServiceIcon } from "@/components/services/ServiceIcon";

export function ServicesSection() {
  return (
    <section
      className="bg-[#111111] py-16 sm:py-20 lg:py-28"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            What We Do
          </p>
          <h2
            id="services-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Our Creative Services
          </h2>
          <p className="mt-4 text-pretty text-base text-stone-400 sm:text-lg">
            Imagery, motion, and direction—built as one cohesive creative
            engine for brands that refuse to look ordinary.
          </p>
        </div>

        <ul className="mt-14 grid list-none grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {SERVICES.map((service) => (
            <li key={service.slug} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-transparent border-t-2 border-t-yellow-600 bg-[#1A1A1A] shadow-none transition duration-300 ease-out will-change-transform hover:scale-105 hover:border-yellow-600/50 hover:shadow-lg hover:shadow-yellow-600/20">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
                  <div className="text-[#D4AF37]">
                    <ServiceIcon slug={service.slug} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold leading-snug text-white sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-stone-400 sm:text-[0.95rem]">
                    {service.summary}
                  </p>
                  <Link
                    href={`/services#${service.slug}`}
                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#D4AF37] transition-colors hover:text-amber-300"
                  >
                    Explore
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
