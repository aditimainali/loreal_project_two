export function HousePhilosophy() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="max-w-6xl mx-auto px-6 py-16 border-t border-[#E4DFD5]"
    >
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B5945B] mb-2">
          House Craft &amp; Typography
        </p>
        <h2
          id="philosophy-heading"
          className="font-display text-3xl md:text-4xl font-semibold text-[#0A0A0A]"
        >
          Parisian Precision in Formulation &amp; Design
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="pt-5 border-t border-[#E4DFD5]">
          <p className="text-xs font-medium text-[#B5945B] tabular-nums">01</p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-[#0A0A0A]">
            Science-Led Actives
          </h3>
          <p className="mt-2.5 text-sm text-[#5A5650] leading-relaxed">
            Every recommendation breaks down concentrated active ingredients—from dual-weight hyaluronic acid to encapsulated pro-retinol—so you understand how and when to layer formulas safely.
          </p>
        </div>

        <div className="pt-5 border-t border-[#E4DFD5]">
          <p className="text-xs font-medium text-[#B5945B] tabular-nums">02</p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-[#0A0A0A]">
            Contextual Routine Memory
          </h3>
          <p className="mt-2.5 text-sm text-[#5A5650] leading-relaxed">
            Your advisor tracks your name, skin and hair profile, and previous questions across turns to refine morning and evening rituals as your preferences evolve.
          </p>
        </div>

        <div className="pt-5 border-t border-[#E4DFD5]">
          <p className="text-xs font-medium text-[#B5945B] tabular-nums">03</p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-[#0A0A0A]">
            Editorial Typographic Identity
          </h3>
          <p className="mt-2.5 text-sm text-[#5A5650] leading-relaxed">
            Inspired by L’Oréal’s custom typographic partnership with Monotype, high-contrast Parisian serif proportions meet crisp modern sans-serif legibility across alabaster, obsidian, and champagne gold tones.
          </p>
        </div>
      </div>
    </section>
  );
}
