import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO, PageRoute } from '../data/resortData';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenBooking: (presetCategory?: string) => void;
}

const DESKTOP_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'rooms', label: 'Rooms' },
  { id: 'restaurant', label: 'Dining' },
  { id: 'banquet', label: 'Banquet' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

const ALL_PAGES: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'rooms', label: 'Rooms & Suites' },
  { id: 'restaurant', label: 'Restaurant' },
  { id: 'banquet', label: 'Banquet & Events' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenBooking,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
          scrolled || currentPage !== 'home'
            ? 'bg-[#0B0B0C]/95 backdrop-blur-md border-b border-[#C8A46B]/20'
            : 'bg-gradient-to-b from-black/75 via-black/40 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="font-serif text-base sm:text-lg md:text-xl font-semibold tracking-[0.14em] text-[#F5F2EB] hover:text-[#DFC394] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A46B]"
          >
            HONEST HOTEL N RESORT
          </button>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium tracking-wide text-[#DDD7CB]"
          >
            {DESKTOP_LINKS.map((link) => {
              const active = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A46B] ${
                    active ? 'text-[#C8A46B]' : 'hover:text-[#F5F2EB]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#C8A46B] transition-opacity duration-200 ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile drawer toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A46B]"
            >
              Book Stay
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F5F2EB] border border-[#C8A46B]/30 hover:border-[#C8A46B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8A46B]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#0B0B0C]/98 backdrop-blur-md flex flex-col justify-between px-6 py-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[#C8A46B]/20">
              <span className="font-serif text-base font-semibold tracking-[0.14em] text-[#F5F2EB] whitespace-nowrap">
                HONEST HOTEL N RESORT
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 text-[#F5F2EB] border border-[#C8A46B]/30 hover:border-[#C8A46B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col divide-y divide-white/10" aria-label="All pages">
              {ALL_PAGES.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`py-4 text-left font-serif text-2xl tracking-wide transition-colors cursor-pointer ${
                      active ? 'text-[#C8A46B]' : 'text-[#F5F2EB] hover:text-[#DFC394]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-8 border-t border-[#C8A46B]/20 space-y-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3.5 px-6 text-xs font-semibold uppercase tracking-[0.16em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors cursor-pointer"
            >
              Book Your Stay
            </button>
            <p className="text-xs text-[#DDD7CB]/75 leading-relaxed">
              {BUSINESS_INFO.phoneDisplay} · {BUSINESS_INFO.email}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
