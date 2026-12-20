import { ArrowRight, Calendar } from 'lucide-react';
import type { Destination } from '../types/expedition';

interface ScheduleSectionProps {
  destinations: Destination[];
  onSelectForInquiry: (destinationId: string) => void;
  onViewDestination: (destination: Destination) => void;
}

export function ScheduleSection({
  destinations,
  onSelectForInquiry,
  onViewDestination,
}: ScheduleSectionProps) {
  return (
    <section
      id="schedule"
      aria-labelledby="schedule-heading"
      className="bg-[#E8F0F2] text-[#071C2C] py-16 sm:py-20 md:py-28 px-5 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#071C2C]/12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#103E57] mb-3">
              Seasonal Planning Guide
            </p>
            <h2
              id="schedule-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#071C2C] leading-[1.15] text-balance"
            >
              Archipelago Monsoon & Visiting Windows
            </h2>
          </div>
          <p className="text-sm text-[#103E57]/85 max-w-md leading-relaxed">
            Indonesia spans two distinct monsoon patterns. Use these regional climate windows to select optimal dates before submitting a custom inquiry.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              className="bg-white border border-[#071C2C]/10 p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-[#103E57] font-medium">
                  <span>{dest.province}</span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums font-semibold text-[#071C2C]">
                    <Calendar className="w-3.5 h-3.5 text-[#103E57]" aria-hidden="true" />
                    {dest.bestVisitingPeriod}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl text-[#071C2C]">
                  {dest.name}
                </h3>

                <p className="mt-2.5 text-sm text-[#071C2C]/75 leading-relaxed">
                  {dest.seasonNotes}
                </p>

                <p className="mt-3 text-xs text-[#103E57]/85">
                  Gateway: {dest.travelInfo.accessHub}
                </p>
              </div>

              <div className="pt-4 border-t border-[#071C2C]/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onViewDestination(dest)}
                  className="min-h-[44px] py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#103E57] hover:text-[#071C2C] cursor-pointer"
                >
                  Region Info
                </button>
                <button
                  type="button"
                  onClick={() => onSelectForInquiry(dest.id)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 bg-[#071C2C] text-white hover:bg-[#103E57] transition-colors text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap cursor-pointer"
                >
                  <span>Inquire</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
