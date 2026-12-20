import { PHILOSOPHY_PILLARS, PHOTO_ASSETS } from '../data/expeditionsData';

export function PhilosophySection() {
  const featurePhoto = PHOTO_ASSETS.wakatobiBeach;

  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className="bg-[#E8F0F2] text-[#071C2C] py-16 sm:py-20 md:py-28 px-5 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
        <div className="lg:col-span-6 flex flex-col">
          <div className="relative flex-1 min-h-[320px] sm:min-h-[420px] lg:min-h-[540px] overflow-hidden bg-[#103E57] border border-[#071C2C]/10">
            <img
              src={featurePhoto.src}
              alt={featurePhoto.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lg:h-full"
            />
          </div>
          <p className="mt-3 text-xs text-[#103E57] tracking-wide">
            {featurePhoto.caption} · Photo by {featurePhoto.photographer} ({featurePhoto.license})
          </p>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between py-2">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#103E57] mb-3">
              Our Story & Philosophy
            </p>
            <h2
              id="our-story-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#071C2C] leading-[1.15] text-balance"
            >
              Exploration Guided by Restraint and Stewardship
            </h2>
            <p className="mt-5 sm:mt-6 text-sm sm:text-base text-[#071C2C]/80 leading-relaxed max-w-xl">
              Across more than 17,000 Indonesian islands, meaningful exploration depends on timing, local respect, and ecological care. Arunika Explorer pairs authentic destination scholarship with unhurried routes across coral sanctuaries and volcanic ridges.
            </p>
          </div>

          <div className="mt-8 sm:mt-10 divide-y divide-[#071C2C]/12 border-t border-b border-[#071C2C]/12">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div key={pillar.index} className="py-5 sm:py-6">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-semibold tracking-[0.15em] text-[#103E57] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="font-display text-xl text-[#071C2C]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-[#071C2C]/75 leading-relaxed pl-8">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
