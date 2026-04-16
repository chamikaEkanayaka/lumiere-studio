import Link from "next/link";
import { ApertureIcon } from "./ApertureIcon";

const SERVICES = [
  { label: "Brand Photography", href: "/services#brand-photography" },
  { label: "Video Production", href: "/services#video-production" },
  { label: "Visual Branding", href: "/services#visual-branding" },
  { label: "Social Media Content", href: "/services#social-media" },
  { label: "Fashion Photography", href: "/services#fashion-photography" },
  { label: "Corporate Photography", href: "/services#corporate-photography" },
] as const;

const STUDIO = [
  { label: "About Us", href: "/about" },
  { label: "Our Portfolio", href: "/portfolio" },
  { label: "Meet The Team", href: "/#team" },
  { label: "Client Stories", href: "/#client-stories" },
  { label: "Careers", href: "/careers" },
] as const;

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" strokeLinecap="round" />
    </svg>
  );
}

function IconFacebook({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M22 12.06c0-5.52-4.48-10-10-10S2 6.54 2 12.06c0 4.99 3.66 9.13 8.44 9.9v-7.05H8.08v-2.85h2.36V9.41c0-2.33 1.39-3.62 3.52-3.62 1.02 0 2.09.18 2.09.18v2.3h-1.18c-1.16 0-1.52.72-1.52 1.46v1.76h2.59l-.41 2.85h-2.18v7.05A10.002 10.002 0 0022 12.06z" />
    </svg>
  );
}

function IconLinkedIn({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function IconBehance({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.685-4.621c.119 1.804 1.729 2.395 2.991 1.235 1.292-1.185 1.073-3.195-.939-3.195h-2.052v1.96zm-9.696-5.26H0v14.925h11.317c4.292 0 6.203-2.208 6.203-5.092 0-2.074-1.175-3.884-3.187-4.53C16.69 11.44 17.98 9.86 17.98 7.72c0-2.65-2.29-4.601-5.53-4.601H5.641v4.6zm5.16 8.905c1.746 0 2.514-1.026 2.514-2.514 0-1.499-.768-2.514-2.514-2.514H8.561v5.028h2.24zm-2.24-7.125h1.92c1.588 0 2.514-.768 2.514-2.123 0-1.365-.926-2.123-2.514-2.123H8.561v4.246z" />
    </svg>
  );
}

const SOCIAL = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/lumierestudio",
    Icon: IconInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com",
    Icon: IconFacebook,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com",
    Icon: IconLinkedIn,
  },
  {
    label: "Behance",
    href: "https://www.behance.net",
    Icon: IconBehance,
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-yellow-600/40 bg-[#080808] text-[#f5f0e8]">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[#D4AF37] transition-colors hover:text-amber-400"
            >
              <ApertureIcon className="h-8 w-8 shrink-0" />
              <span className="text-xl font-semibold tracking-[0.02em] [font-family:var(--font-logo-serif),ui-serif,Georgia,serif] sm:text-2xl">
                Lumière Studio
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#e8e4dc]/90">
              Premium photography and visual branding for brands that lead with
              presence.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {SOCIAL.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4AF37] transition-colors hover:text-amber-300"
                  aria-label={label}
                >
                  <Icon className="h-6 w-6" />
                </a>
              ))}
            </div>
            <div
              className="mt-6 h-px max-w-[200px] bg-gradient-to-r from-[#D4AF37]/60 to-transparent"
              aria-hidden
            />
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-[#D4AF37]">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-[#f5f0e8]/90 transition-colors hover:text-white"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-[#D4AF37]">
              Studio
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {STUDIO.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="text-[#f5f0e8]/90 transition-colors hover:text-white"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-[#D4AF37]">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#f5f0e8]/90">
              <li className="flex gap-2">
                <span aria-hidden>📍</span>
                <span>Colombo 03, Sri Lanka</span>
              </li>
              <li className="flex gap-2">
                <span aria-hidden>📞</span>
                <a
                  href="tel:+94778901234"
                  className="transition-colors hover:text-white"
                >
                  +94 77 890 1234
                </a>
              </li>
              <li className="flex gap-2">
                <span aria-hidden>✉️</span>
                <a
                  href="mailto:hello@lumierestudio.lk"
                  className="transition-colors hover:text-white"
                >
                  hello@lumierestudio.lk
                </a>
              </li>
              <li className="flex gap-2">
                <span aria-hidden>📸</span>
                <a
                  href="https://www.instagram.com/lumierestudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  @lumierestudio
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-yellow-600/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-center text-xs text-[#e8e4dc]/75 sm:text-left sm:text-sm">
              © 2025 Lumière Studio. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium sm:text-sm">
              <Link
                href="/privacy"
                className="text-[#D4AF37] transition-colors hover:text-amber-300"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-[#D4AF37] transition-colors hover:text-amber-300"
              >
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
