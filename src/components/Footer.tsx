import React from 'react';
import { MapPin, Phone, Mail, Navigation, Clock } from 'lucide-react';
import { BUSINESS_INFO, PageRoute } from '../data/resortData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenBooking: () => void;
}

const FOOTER_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'rooms', label: 'Rooms & Suites' },
  { id: 'restaurant', label: 'Restaurant & Bar' },
  { id: 'banquet', label: 'Banquet & Events' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact & Directions' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  return (
    <footer className="bg-[#0B0B0C] text-[#F5F2EB] border-t border-[#C8A46B]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h2 className="font-serif text-2xl font-semibold tracking-[0.12em] text-[#F5F2EB]">
                {BUSINESS_INFO.name}
              </h2>
              <p className="mt-2 text-sm text-[#C8A46B] italic font-serif text-lg">
                {BUSINESS_INFO.tagline}
              </p>
            </div>
            <p className="text-sm text-[#DDD7CB]/80 leading-relaxed max-w-sm">
              Welcoming travellers, families, corporate guests, and celebrations in the Karbi Anglong region of Assam with composed hospitality and dependable comfort.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors cursor-pointer whitespace-nowrap"
              >
                Book Your Stay
              </button>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A46B]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DDD7CB]/85">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#C8A46B] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Operations Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A46B]">
              Reservations & Desk
            </h3>
            <div className="space-y-3 text-sm text-[#DDD7CB]/85">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-start gap-2.5 hover:text-[#C8A46B] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 mt-0.5 text-[#C8A46B] shrink-0" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-start gap-2.5 hover:text-[#C8A46B] transition-colors break-all"
              >
                <Mail className="w-4 h-4 mt-0.5 text-[#C8A46B] shrink-0" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 mt-0.5 text-[#C8A46B] shrink-0" />
                <div className="space-y-1 text-xs leading-relaxed text-[#DDD7CB]/75">
                  <p>Standard check-in: {BUSINESS_INFO.checkInTime}</p>
                  <p>{BUSINESS_INFO.operationsNote}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Verified Location Section */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A46B]">
              Location
            </h3>
            <div className="space-y-3 text-sm text-[#DDD7CB]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-1 text-[#C8A46B] shrink-0" />
                <div className="space-y-1.5">
                  <p className="font-medium text-[#F5F2EB]">{BUSINESS_INFO.address}</p>
                  <p className="text-xs text-[#DDD7CB]/75 leading-relaxed">
                    {BUSINESS_INFO.locationReference}
                  </p>
                </div>
              </div>
              <a
                href={BUSINESS_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border border-[#C8A46B]/50 text-[#DFC394] hover:bg-[#C8A46B] hover:text-[#0B0B0C] transition-colors whitespace-nowrap"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#DDD7CB]/60">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>
            All room bookings and event enquiries are finalized directly upon hotel confirmation.
          </p>
        </div>
      </div>
    </footer>
  );
};
