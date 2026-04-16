"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  PORTFOLIO_ITEMS,
  PORTFOLIO_TABS,
  type PortfolioFilter,
} from "@/data/portfolio";

export function PortfolioPageContent() {
  const [filter, setFilter] = useState<PortfolioFilter>("all");

  const visible = useMemo(() => {
    if (filter === "all") return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <>
      <div
        className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 text-sm text-stone-500 sm:text-base"
        role="tablist"
        aria-label="Filter portfolio by category"
      >
        {PORTFOLIO_TABS.map((tab, index) => {
          const selected = filter === tab.value;
          return (
            <div key={tab.value} className="flex items-center gap-2">
              {index > 0 ? (
                <span className="select-none text-[#D4AF37]/50" aria-hidden>
                  ◆
                </span>
              ) : null}
              <button
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(tab.value)}
                className={`rounded-md px-2 py-1 transition-colors ${
                  selected
                    ? "font-semibold text-[#D4AF37]"
                    : "text-stone-400 hover:text-stone-200"
                }`}
              >
                {tab.label}
              </button>
            </div>
          );
        })}
      </div>

      <ul className="mt-12 grid list-none grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.id} id={project.slug} className="scroll-mt-28">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-yellow-600/25 bg-[#1A1A1A] shadow-lg shadow-black/20 transition duration-300 hover:border-yellow-600/45 hover:shadow-yellow-600/15">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={project.src}
                  alt={project.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  unoptimized
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90"
                  aria-hidden
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <span className="inline-block rounded-md border border-amber-400/50 bg-black/40 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-[#D4AF37] backdrop-blur-sm sm:text-xs">
                    {project.badge}
                  </span>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-white sm:text-xl [font-family:var(--font-logo-serif),ui-serif,Georgia,serif]">
                    {project.title}
                  </h3>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-sm font-medium text-stone-300 sm:text-base">
                  {project.summary}
                </p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-stone-500">
                  {project.description}
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex w-fit items-center gap-1 text-sm font-semibold text-[#D4AF37] transition-colors hover:text-amber-300"
                >
                  Discuss a similar project
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ul>

      {visible.length === 0 ? (
        <p className="mt-12 text-center text-stone-500">
          No projects in this category yet.
        </p>
      ) : null}
    </>
  );
}
