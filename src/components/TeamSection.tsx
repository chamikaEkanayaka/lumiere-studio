import Image from "next/image";
import Link from "next/link";

const TEAM = [
  {
    name: "Kavya Rajapaksa",
    role: "Founder & Lead Photographer",
    image: "/Images/TeamAvtKavya.png",
    bio: "Sets the visual north star for every campaign—lighting, mood, and story with uncompromising craft.",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Dineth Alwis",
    role: "Creative Director",
    image: "/Images/TeamAvtDineth.png",
    bio: "Shapes concepts from treatment to final frame—ensuring every deliverable feels cinematic and cohesive.",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Sasha Perera",
    role: "Brand Strategist",
    image: "/Images/TeamAvtSasha.png",
    bio: "Aligns creative with business goals—messaging, positioning, and a brand voice that converts.",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
  },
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

export function TeamSection() {
  return (
    <section
      id="team"
      className="scroll-mt-28 bg-[#080808] py-16 sm:py-20 lg:py-28"
      aria-labelledby="team-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            The Team
          </p>
          <h2
            id="team-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            The Minds Behind the Lens
          </h2>
          <p className="mt-4 text-pretty text-base text-stone-400 sm:text-lg">
            A tight, senior-led team built for clarity, craft, and calm execution.
          </p>
        </div>

        <ul className="mt-14 grid list-none grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
          {TEAM.map((member) => (
            <li key={member.name}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-yellow-600/30 bg-[#111111] transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-yellow-600/20">
                <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden border-b-2 border-yellow-600">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    className="object-cover object-top"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    unoptimized
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-xl font-semibold leading-snug tracking-tight text-white [font-family:var(--font-logo-serif),ui-serif,Georgia,serif] sm:text-2xl">
                    {member.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#D4AF37] sm:text-base">
                    {member.role}
                  </p>
                  <p className="mt-4 line-clamp-2 flex-1 text-sm leading-relaxed text-stone-400 sm:text-[0.95rem]">
                    {member.bio}
                  </p>
                  <div className="mt-6 flex items-center gap-4">
                    <Link
                      href={member.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#D4AF37] transition-colors hover:text-amber-300"
                      aria-label={`${member.name} on Instagram`}
                    >
                      <IconInstagram className="h-6 w-6" />
                    </Link>
                    <Link
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#D4AF37] transition-colors hover:text-amber-300"
                      aria-label={`${member.name} on LinkedIn`}
                    >
                      <IconLinkedIn className="h-6 w-6" />
                    </Link>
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
