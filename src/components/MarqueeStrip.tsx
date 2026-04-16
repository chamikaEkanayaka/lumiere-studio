const MARQUEE_TEXT =
  "Brand Photography ◆ Visual Branding ◆ Fashion Editorials ◆ Video Production ◆ Corporate Photography ◆ Social Media Content ◆ Product Photography ◆ Creative Direction ◆";

export function MarqueeStrip() {
  return (
    <section
      className="marquee-strip border-y-[0.5px] border-[#D4AF37]/35 bg-[#111111] py-2.5 sm:py-3"
      aria-label="Services and specialties"
    >
      <div className="overflow-hidden">
        <div className="marquee-track flex w-max">
          <span
            className="inline-block shrink-0 px-6 text-sm font-medium tracking-wide text-[#D4AF37] sm:text-base"
            style={{
              textShadow:
                "0 0 10px rgba(212, 175, 55, 0.35), 0 0 24px rgba(212, 175, 55, 0.12)",
            }}
          >
            {MARQUEE_TEXT}
          </span>
          <span
            className="inline-block shrink-0 px-6 text-sm font-medium tracking-wide text-[#D4AF37] sm:text-base"
            style={{
              textShadow:
                "0 0 10px rgba(212, 175, 55, 0.35), 0 0 24px rgba(212, 175, 55, 0.12)",
            }}
            aria-hidden
          >
            {MARQUEE_TEXT}
          </span>
        </div>
      </div>
    </section>
  );
}
