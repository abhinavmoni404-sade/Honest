import React from 'react';
import { ArrowRight, Phone, Mail, MessageSquare, Clock, Wine, Utensils, Calendar } from 'lucide-react';
import {
  BUSINESS_INFO,
  DINING_HIGHLIGHTS,
  BANQUET_EVENT_TYPES,
  PageRoute,
  RESORT_IMAGES,
  ROOM_CATEGORIES,
  TESTIMONIALS,
  buildWhatsAppLink,
} from '../data/resortData';
import { ResilientImage } from '../components/ResilientImage';
import { ResortMapSection } from '../components/ResortMapSection';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenBooking: (presetCategory?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenBooking }) => {
  return (
    <div>
      {/* 1. Full-Screen Cinematic Hero Section */}
      <section className="relative min-h-[92vh] md:min-h-screen flex items-end pb-16 sm:pb-24 pt-28 overflow-hidden bg-[#0B0B0C]">
        <div className="absolute inset-0">
          <ResilientImage
            src={RESORT_IMAGES.heroExterior}
            alt="Honest Hotel N Resort architectural exterior in Langhin, Assam at twilight"
            loading="eager"
            className="w-full h-full object-cover animate-ken-burns"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/60 to-black/35"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#DFC394]">
              Honest Hotel N Resort · Langhin, Assam
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08] text-[#F5F2EB] text-balance">
              Experience Hospitality Beyond Expectations.
            </h1>
            <p className="text-base sm:text-lg text-[#DDD7CB]/90 max-w-xl leading-relaxed">
              {BUSINESS_INFO.tagline} Refined rooms, regional Assamese and multi-cuisine dining, and curated banquet celebrations along the Karbi Anglong highway corridor.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center justify-center px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors cursor-pointer whitespace-nowrap"
              >
                Book Your Stay
              </button>
              <button
                type="button"
                onClick={() => onNavigate('rooms')}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] border border-[#F5F2EB]/35 text-[#F5F2EB] hover:border-[#C8A46B] hover:text-[#DFC394] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Rooms</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quiet Editorial Operations Strip */}
          <div className="mt-12 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#DDD7CB]/80">
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#C8A46B] shrink-0" />
              <span>Standard Check-in: {BUSINESS_INFO.checkInTime}</span>
            </div>
            <div>
              <span>{BUSINESS_INFO.operationsNote}</span>
            </div>
            <div className="sm:text-right tabular-nums">
              <span>Reservations: {BUSINESS_INFO.phoneDisplay}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Short Hotel Introduction (Ivory Contrast Band) */}
      <section className="bg-[#F6F3EC] text-[#141416] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8E6B32]">
                Our Philosophy
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight text-balance">
                {BUSINESS_INFO.tagline}
              </h2>
              <p className="text-base text-stone-700 leading-relaxed">
                Positioned near Goraimari Stadium along the Langhin–Dokmoka–Dimapur–Guwahati highway corridor, Honest Hotel N Resort brings composed architectural warmth and attentive regional service to every guest arrival.
              </p>
              <p className="text-base text-stone-700 leading-relaxed">
                Whether resting between journeys, hosting extended family in interconnected suites, dining over authentic Assamese thalis, or celebrating milestones in our banquet hall, every detail is handled with quiet reliability.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#141416] border-b border-[#8E6B32] pb-1.5 hover:text-[#8E6B32] transition-colors cursor-pointer"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden border border-stone-300">
                <ResilientImage
                  src={RESORT_IMAGES.executiveSuite}
                  alt="Refined bedroom suite at Honest Hotel N Resort"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Accommodation */}
      <section className="bg-[#0B0B0C] text-[#F5F2EB] py-20 md:py-28 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B]">
                Accommodation
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-balance">
                Rooms & Suites Tailored to Your Stay
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('rooms')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC394] hover:text-[#F5F2EB] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>View All Accommodations</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ROOM_CATEGORIES.map((room, idx) => (
              <article
                key={room.id}
                className="group bg-[#141416] border border-white/10 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#0B0B0C]">
                    <ResilientImage
                      src={room.images[0].src}
                      alt={room.images[0].alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 sm:p-8 space-y-4">
                    <p className="text-xs text-[#C8A46B] tracking-[0.14em] uppercase">
                      0{idx + 1}. {room.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F2EB]">
                      {room.title}
                    </h3>
                    <p className="text-sm text-[#DDD7CB]/80 leading-relaxed">
                      {room.description}
                    </p>
                    <p className="text-xs text-[#DDD7CB]/65 pt-2 border-t border-white/10">
                      {room.amenities.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenBooking(room.title)}
                    className="px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Request Availability
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('rooms')}
                    className="px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border border-white/20 text-[#F5F2EB] hover:border-[#C8A46B] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Room Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Restaurant Highlights */}
      <section className="bg-[#141416] text-[#F5F2EB] py-20 md:py-28 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="aspect-[4/3] sm:aspect-auto overflow-hidden border border-white/10">
                <ResilientImage
                  src={RESORT_IMAGES.assameseThali}
                  alt="Assamese traditional thali served on handcrafted bell-metal ware"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] sm:aspect-auto overflow-hidden border border-white/10">
                <ResilientImage
                  src={RESORT_IMAGES.restaurantInterior}
                  alt="Evening restaurant dining room and bar lounge"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B]">
                  Dining & Lounge
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight text-balance">
                  Assamese Heritage & Multi-Cuisine Dining
                </h2>
                <p className="text-sm sm:text-base text-[#DDD7CB]/80 leading-relaxed">
                  From authentic Assamese traditional thalis and clay-oven tandoori platters to multi-cuisine courses, morning breakfast buffets, and evening bar service.
                </p>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {DINING_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.id}
                    className="py-3.5 flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="font-medium text-[#F5F2EB]">{item.title}</span>
                    <span className="text-xs text-[#C8A46B] whitespace-nowrap">
                      {item.highlight}
                    </span>
                  </div>
                ))}
                <div className="py-3.5 flex items-center justify-between gap-4 text-sm">
                  <span className="font-medium text-[#F5F2EB] inline-flex items-center gap-2">
                    <Wine className="w-4 h-4 text-[#C8A46B]" />
                    <span>Available Bar Service</span>
                  </span>
                  <span className="text-xs text-[#DDD7CB]/70 whitespace-nowrap">
                    On-Site Lounge
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('restaurant')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Utensils className="w-4 h-4" />
                  <span>Explore Restaurant</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Banquet & Events Showcase */}
      <section className="bg-[#0B0B0C] text-[#F5F2EB] py-20 md:py-28 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B]">
                Banquet & Celebrations
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight text-balance">
                Spaces Crafted for Milestone Gatherings
              </h2>
              <p className="text-sm sm:text-base text-[#DDD7CB]/80 leading-relaxed">
                Host weddings, birthday celebrations, anniversaries, corporate meetings, and private gatherings with dedicated event coordination and bespoke on-site catering.
              </p>

              <ul className="space-y-2.5 text-sm text-[#DDD7CB]/90 pt-2">
                {BANQUET_EVENT_TYPES.map((ev) => (
                  <li key={ev.id} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-[#C8A46B] shrink-0" aria-hidden="true" />
                    <span>{ev.title}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('banquet')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Request a Quotation</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[16/9] overflow-hidden border border-[#C8A46B]/25">
                <ResilientImage
                  src={RESORT_IMAGES.banquetHall}
                  alt="Grand banquet hall set for wedding and celebration events"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Guest Experience & Attributable Testimonials (Ivory Contrast Band) */}
      <section className="bg-[#F6F3EC] text-[#141416] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8E6B32]">
                Guest Experience
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-tight text-balance">
                Attentive Care From Arrival to Departure
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed">
                With standard check-in at {BUSINESS_INFO.checkInTime} and 24-hour assistance subject to confirmation, our team ensures every stay, meal, and celebration unfolds smoothly.
              </p>
              <div className="pt-4 border-t border-stone-300 space-y-2 text-xs text-stone-600">
                <p>01. Direct WhatsApp & telephone desk coordination</p>
                <p>02. Authentic Assamese dining & bar lounge</p>
                <p>03. Highway-corridor convenience near Goraimari Stadium</p>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="bg-white border border-stone-200 p-6 sm:p-7 flex flex-col justify-between space-y-6"
                >
                  <p className="text-sm text-stone-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="pt-4 border-t border-stone-200">
                    <p className="font-serif text-lg font-semibold text-[#141416]">
                      {item.guestName}
                    </p>
                    <p className="text-xs text-stone-500 mt-0.5">{item.context}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Interactive Map & Location */}
      <ResortMapSection compact />

      {/* 8. Direct Contact Strip */}
      <section className="bg-[#141416] text-[#F5F2EB] py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B]">
              Direct Concierge
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium">
              Plan Your Visit to Langhin
            </h2>
            <p className="text-sm text-[#DDD7CB]/75">
              Reach our desk directly for room availability, dining reservations, or event quotations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppLink(`Hello ${BUSINESS_INFO.name}, I would like to make an enquiry.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Desk</span>
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] border border-white/20 text-[#F5F2EB] hover:border-[#C8A46B] transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#C8A46B]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS_INFO.emailHref}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] border border-white/20 text-[#F5F2EB] hover:border-[#C8A46B] transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#C8A46B]" />
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
