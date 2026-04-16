"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  PORTFOLIO_ITEMS as ITEMS,
  PORTFOLIO_TABS as TABS,
  type PortfolioFilter as Filter,
} from "@/data/portfolio";

type PortfolioItem = (typeof ITEMS)[number];

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
      />
    </svg>
  );
}

type CardLayout = "magazine" | "filtered";

const CARD_LAYOUT: Record<CardLayout, string> = {
  /* Mobile stack: comfortable min height. lg: fills grid cell — rows share equal height via parent grid */
  magazine:
    "min-h-[220px] sm:min-h-[260px] lg:h-full lg:min-h-0",
  filtered: "h-full min-h-[240px] sm:min-h-[280px]",
};

/** lg: 4×2 grid — left column spans 2 cols × 2 rows (large tiles); right is 2×2 (small tiles). Rows align. */
const MAGAZINE_CELL: string[] = [
  "lg:col-span-2 lg:col-start-1 lg:row-start-1",
  "lg:col-span-2 lg:col-start-1 lg:row-start-2",
  "lg:col-span-1 lg:col-start-3 lg:row-start-1",
  "lg:col-span-1 lg:col-start-4 lg:row-start-1",
  "lg:col-span-1 lg:col-start-3 lg:row-start-2",
  "lg:col-span-1 lg:col-start-4 lg:row-start-2",
];

function PortfolioCard({
  item,
  layout,
  magazineIndex,
}: {
  item: PortfolioItem;
  layout: CardLayout;
  /** Index 0–5 when layout is magazine — drives grid placement + image sizes */
  magazineIndex?: number;
}) {
  const wideMagazineCell =
    layout === "magazine" &&
    magazineIndex !== undefined &&
    magazineIndex < 2;

  return (
    <Link
      href="/portfolio"
      className={`portfolio-card relative block min-h-0 overflow-hidden rounded-xl ${CARD_LAYOUT[layout]} ${layout === "magazine" && magazineIndex !== undefined ? MAGAZINE_CELL[magazineIndex] : ""}`}
    >
      <span className="absolute inset-0 z-0 block">
        <Image
          src={item.src}
          alt={item.alt}
          fill
          unoptimized
          loading="eager"
          sizes={
            layout === "filtered"
              ? "(min-width: 1024px) 33vw, 100vw"
              : wideMagazineCell
                ? "(min-width: 1024px) 50vw, 100vw"
                : "(min-width: 1024px) 25vw, 50vw"
          }
          className="portfolio-card-image object-cover transition duration-500 will-change-transform"
        />
      </span>
      <div
        className="portfolio-overlay pointer-events-none absolute inset-0 z-[1] bg-transparent transition-colors duration-500"
        aria-hidden
      />
      <div className="portfolio-hover-ui pointer-events-none absolute inset-0 z-[2] flex items-center justify-center opacity-0 transition-opacity duration-500">
        <ArrowIcon className="h-9 w-9 text-white drop-shadow-md sm:h-10 sm:w-10" />
      </div>
      <div className="portfolio-hover-ui pointer-events-none absolute left-3 top-3 z-[2] opacity-0 transition-opacity duration-500 sm:left-4 sm:top-4">
        <span className="inline-block rounded-md border border-amber-400/60 bg-black/35 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-[#D4AF37] backdrop-blur-sm sm:text-xs">
          {item.badge}
        </span>
      </div>
    </Link>
  );
}

export function PortfolioShowcase() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(() => {
    if (filter === "all") return ITEMS;
    return ITEMS.filter((i) => i.category === filter);
  }, [filter]);

  const showMagazineLayout = filter === "all" && visible.length === 6;

  return (
    <section
      className="bg-[#080808] py-16 sm:py-20 lg:py-28"
      aria-labelledby="portfolio-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Our Work
          </p>
          <h2
            id="portfolio-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Selected Projects
          </h2>
        </div>

        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-3 text-sm text-stone-500 sm:text-base"
          role="tablist"
          aria-label="Filter portfolio by category"
        >
          {TABS.map((tab, index) => {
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

        <div className="mt-12">
          {showMagazineLayout ? (
            <div
              className="grid grid-cols-1 gap-4 lg:min-h-[min(720px,78svh)] lg:grid-cols-4 lg:[grid-template-rows:minmax(0,1fr)_minmax(0,1fr)]"
            >
              {ITEMS.map((item, index) => (
                <PortfolioCard
                  key={item.id}
                  item={item}
                  layout="magazine"
                  magazineIndex={index}
                />
              ))}
            </div>
          ) : (
            <ul className="grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((item) => (
                <li key={item.id} className="min-h-[240px] sm:min-h-[280px]">
                  <PortfolioCard item={item} layout="filtered" />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-12 flex justify-center sm:mt-14">
          <Link
            href="/portfolio"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-amber-500/85 px-8 py-2.5 text-sm font-semibold text-amber-400 transition-colors hover:border-amber-400 hover:bg-amber-500/10 hover:text-amber-300 sm:text-base"
          >
            View Full Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
