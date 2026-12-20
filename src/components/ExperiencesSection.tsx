import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCES } from '../data/expeditionsData';
import type { ExpeditionCategory } from '../types/expedition';

interface ExperiencesSectionProps {
  onSelectExperienceCategory: (category: Exclude<ExpeditionCategory, 'All'>) => void;
}

export function ExperiencesSection({
  onSelectExperienceCategory,
}: ExperiencesSectionProps) {
  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="bg-[#071C2C] text-white py-16 sm:py-20 md:py-28 px-5 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl pb-10 sm:pb-12 border-b border-white/15">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D8C5A5] mb-3">
            The Experience
          </p>
          <h2
            id="experiences-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.15] text-balance"
          >
            Four Ways Into the Archipelago
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#E8F0F2]/80 leading-relaxed">
            Each journey balances marine navigation, volcanic highlands, wildlife observation, and cultural stewardship. Select any discipline to filter matching destinations.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERIENCES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectExperienceCategory(item.linkedCategory)}
              className="group relative flex flex-col text-left bg-[#103E57]/35 border border-white/12 hover:border-[#D8C5A5]/70 transition-colors duration-300 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8C5A5]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#103E57]">
                <img
                  src={item.image.src}
                  alt={item.image.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071C2C]/80 via-[#071C2C]/20 to-transparent"
                />
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#D8C5A5]">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#E8F0F2]/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-medium tracking-[0.14em] uppercase text-[#D8C5A5]">
                  <span>View {item.linkedCategory}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
