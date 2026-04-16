"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ApertureIcon } from "./ApertureIcon";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

type NavbarProps = {
  logoClassName: string;
};

export function Navbar({ logoClassName }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        className={[
          "sticky top-0 z-[60] w-full border-b border-yellow-700/30 bg-[#080808]",
          "transition-[background-color,backdrop-filter] duration-300",
          scrolled ? "backdrop-blur-md supports-[backdrop-filter]:bg-[#080808]/88" : "",
        ].join(" ")}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[4.25rem] sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5"
            onClick={() => setMenuOpen(false)}
          >
            <ApertureIcon className="h-8 w-8 text-amber-500/95 transition-colors group-hover:text-amber-400" />
            <span
              className={`${logoClassName} text-xl font-semibold tracking-[0.02em] text-amber-500/95 sm:text-2xl`}
            >
              Lumière Studio
            </span>
          </Link>

          <nav
            className="hidden items-center gap-8 md:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="relative py-1 text-[0.95rem] font-medium text-[#f5f0e8] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-amber-500 after:transition-transform after:duration-200 hover:text-amber-400 hover:after:scale-x-100"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 md:flex">
            <Link
              href="/portfolio"
              className="rounded-md border border-amber-500/80 px-4 py-2 text-sm font-medium text-amber-400 transition-colors hover:border-amber-400 hover:bg-amber-500/10 hover:text-amber-300"
            >
              Our Work
            </Link>
            <Link
              href="/contact"
              className="rounded-md bg-gradient-to-b from-amber-400 to-amber-600 px-4 py-2 text-sm font-semibold text-[#080808] shadow-lg shadow-yellow-600/40 transition-[filter,box-shadow] hover:brightness-105"
            >
              Book a Shoot
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-amber-500 transition-colors hover:bg-white/5 hover:text-amber-400 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={[
          "fixed inset-0 z-40 flex flex-col bg-[#080808]/98 backdrop-blur-sm pt-16 transition-[visibility,opacity] duration-300 md:hidden",
          menuOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0",
        ].join(" ")}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!menuOpen}
      >
        <nav
          className="flex flex-1 flex-col items-center justify-center gap-0 px-6"
          aria-label="Mobile primary"
        >
          {NAV_LINKS.map(({ label, href }, i) => (
            <div key={href} className="w-full max-w-xs">
              {i > 0 ? (
                <div className="border-t border-yellow-700/30" aria-hidden />
              ) : null}
              <Link
                href={href}
                className="block py-5 text-center text-lg font-medium text-[#f5f0e8] transition-colors hover:text-amber-400"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            </div>
          ))}
        </nav>
        <div className="border-t border-yellow-700/30 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <Link
            href="/contact"
            className="flex w-full items-center justify-center rounded-md bg-gradient-to-b from-amber-400 to-amber-600 py-3.5 text-base font-semibold text-[#080808] shadow-lg shadow-yellow-600/40"
            onClick={() => setMenuOpen(false)}
          >
            Book a Shoot
          </Link>
        </div>
      </div>
    </>
  );
}
