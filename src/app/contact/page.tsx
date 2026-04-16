import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Lumière Studio — Colombo. Book a shoot, ask about services, or say hello.",
};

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

export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col bg-[#080808]">
      <header className="border-b border-yellow-600/20 bg-[#111111] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Get in Touch
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Let&apos;s Create Something Remarkable
          </h1>
          <p className="mt-5 text-pretty text-base text-stone-400 sm:text-lg">
            Share your goals, timeline, and references—we&apos;ll follow up with
            a clear next step.
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="flex flex-col justify-start">
          <h2 className="text-lg font-semibold text-white">Studio</h2>
          <ul className="mt-6 space-y-5 text-[#f5f0e8]/90">
            <li className="flex gap-3">
              <span className="text-lg" aria-hidden>
                📍
              </span>
              <span>Colombo 03, Sri Lanka</span>
            </li>
            <li className="flex gap-3">
              <span className="text-lg" aria-hidden>
                📞
              </span>
              <a
                href="tel:+94778901234"
                className="transition-colors hover:text-white"
              >
                +94 77 890 1234
              </a>
            </li>
            <li className="flex gap-3">
              <span className="text-lg" aria-hidden>
                ✉️
              </span>
              <a
                href="mailto:hello@lumierestudio.lk"
                className="transition-colors hover:text-white"
              >
                hello@lumierestudio.lk
              </a>
            </li>
            <li className="flex gap-3">
              <span className="text-lg" aria-hidden>
                📸
              </span>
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

          <div className="mt-10">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
              Follow
            </h3>
            <div className="mt-4 flex flex-wrap gap-4">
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
          </div>

          <div className="mt-10 rounded-2xl border border-yellow-600/20 bg-[#111111] p-6">
            <h3 className="text-sm font-semibold text-[#D4AF37]">
              Prefer email?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-400">
              For RFPs and detailed briefs, you can also reach us directly at{" "}
              <a
                href="mailto:hello@lumierestudio.lk"
                className="font-medium text-[#f5f0e8] underline decoration-yellow-600/50 underline-offset-2 hover:decoration-amber-400"
              >
                hello@lumierestudio.lk
              </a>
              .
            </p>
          </div>

          <div className="mt-8">
            <Link
              href="/services"
              className="text-sm font-medium text-[#D4AF37] transition-colors hover:text-amber-300"
            >
              Browse services →
            </Link>
          </div>
        </div>

        <div>
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
