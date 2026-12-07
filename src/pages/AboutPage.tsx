import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, PageRoute, RESORT_IMAGES } from '../data/resortData';
import { ResilientImage } from '../components/ResilientImage';
import { ResortMapSection } from '../components/ResortMapSection';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenBooking }) => {
  return (
    <div className="pt-20 bg-[#0B0B0C] text-[#F5F2EB]">
      {/* Hotel Introduction */}
      <section className="py-16 md:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B]">
              About Us
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight text-balance">
              {BUSINESS_INFO.tagline}
            </h1>
            <p className="text-base text-[#DDD7CB]/85 leading-relaxed">
              Located in Langhin within the Karbi Anglong region of Assam, {BUSINESS_INFO.name} was established to offer travellers, families, and local celebrations a setting defined by genuine warmth, cleanliness, and calm comfort.
            </p>
            <p className="text-base text-[#DDD7CB]/80 leading-relaxed">
              Situated near Goraimari Stadium along the Langhin–Dokmoka–Dimapur–Guwahati highway corridor, our property brings together restful accommodations, heritage Assamese and multi-cuisine dining, and dedicated banquet hosting under one roof.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden border border-[#C8A46B]/25">
              <ResilientImage
                src={RESORT_IMAGES.heroExterior}
                alt="Honest Hotel N Resort exterior architecture in Langhin, Assam"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hospitality Philosophy & Core Pillars (Ivory Contrast) */}
      <section className="py-20 md:py-28 bg-[#F6F3EC] text-[#141416]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8E6B32]">
              Hospitality Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium">
              Three Pillars of Guest Care
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-stone-200 p-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6B32]">
                01. Accommodation Overview
              </p>
              <h3 className="font-serif text-2xl font-medium">
                Thoughtfully Configured Stays
              </h3>
              <p className="text-sm text-stone-700 leading-relaxed">
                From climate-controlled AC Rooms and spacious Family Rooms to Interconnected Family Suites and Executive Suites with dedicated work areas, every stay is prepared for standard 2:00 PM check-in with 24-hour assistance subject to confirmation.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('rooms')}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#141416] border-b border-[#8E6B32] pb-1 hover:text-[#8E6B32] transition-colors cursor-pointer"
              >
                <span>Explore Rooms</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-white border border-stone-200 p-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6B32]">
                02. Dining Overview
              </p>
              <h3 className="font-serif text-2xl font-medium">
                Assamese & Multi-Cuisine Kitchen
              </h3>
              <p className="text-sm text-stone-700 leading-relaxed">
                Our restaurant brings together Assamese traditional thalis, multi-cuisine dishes, tandoori platters, snacks, a morning breakfast buffet, and available on-site bar service to satisfy both local residents and highway travellers.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('restaurant')}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#141416] border-b border-[#8E6B32] pb-1 hover:text-[#8E6B32] transition-colors cursor-pointer"
              >
                <span>Explore Dining</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-white border border-stone-200 p-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6B32]">
                03. Event Hosting Capabilities
              </p>
              <h3 className="font-serif text-2xl font-medium">
                Weddings, Meetings & Milestones
              </h3>
              <p className="text-sm text-stone-700 leading-relaxed">
                Our banquet space accommodates weddings, birthday celebrations, anniversaries, corporate meetings, and private gatherings, supported by customized event catering and dedicated desk coordination.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('banquet')}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#141416] border-b border-[#8E6B32] pb-1 hover:text-[#8E6B32] transition-colors cursor-pointer"
              >
                <span>Banquet & Events</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] bg-[#141416] text-[#F5F2EB] hover:bg-[#8E6B32] transition-colors cursor-pointer"
            >
              Book Your Stay
            </button>
          </div>
        </div>
      </section>

      <ResortMapSection compact />
    </div>
  );
};
