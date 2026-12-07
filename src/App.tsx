import { useState, useEffect, useCallback } from 'react';
import { PageRoute, BUSINESS_INFO } from './data/resortData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { HomePage } from './pages/HomePage';
import { RoomsPage } from './pages/RoomsPage';
import { RestaurantPage } from './pages/RestaurantPage';
import { BanquetPage } from './pages/BanquetPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Honest Hotel N Resort – Luxury Hospitality in Langhin, Assam',
  rooms: 'Rooms & Suites – Honest Hotel N Resort, Langhin',
  restaurant: 'Restaurant & Bar Service – Honest Hotel N Resort, Langhin',
  banquet: 'Banquet & Events – Honest Hotel N Resort, Langhin',
  gallery: 'Gallery – Honest Hotel N Resort, Langhin',
  about: 'About Us – Honest Hotel N Resort, Langhin',
  contact: 'Contact & Directions – Honest Hotel N Resort, Langhin',
};

const VALID_PAGES: PageRoute[] = [
  'home',
  'rooms',
  'restaurant',
  'banquet',
  'gallery',
  'about',
  'contact',
];

function getInitialPage(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialPage);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [presetCategory, setPresetCategory] = useState<string | undefined>(undefined);
  const [presetGuests, setPresetGuests] = useState<number | undefined>(undefined);
  const [presetRequest, setPresetRequest] = useState<string | undefined>(undefined);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  // Sync page title for SEO
  useEffect(() => {
    document.title = PAGE_TITLES[currentPage] || BUSINESS_INFO.name;
  }, [currentPage]);

  // Listen to browser hashchange for back/forward navigation
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageRoute;
      if (VALID_PAGES.includes(hash)) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Google Maps Platform Demo Key quota listener (Case A)
  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const handleNavigate = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenBooking = useCallback(
    (category?: string, guests?: number, note?: string) => {
      setPresetCategory(category);
      setPresetGuests(guests);
      setPresetRequest(note);
      setBookingOpen(true);
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0C] text-[#F5F2EB]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenBooking={(cat) => handleOpenBooking(cat)}
          />
        )}
        {currentPage === 'rooms' && (
          <RoomsPage
            onOpenBooking={(cat, guests, note) =>
              handleOpenBooking(cat, guests, note)
            }
          />
        )}
        {currentPage === 'restaurant' && <RestaurantPage />}
        {currentPage === 'banquet' && <BanquetPage />}
        {currentPage === 'gallery' && <GalleryPage />}
        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        presetRoomCategory={presetCategory}
        presetGuests={presetGuests}
        presetSpecialRequest={presetRequest}
      />
    </div>
  );
}
