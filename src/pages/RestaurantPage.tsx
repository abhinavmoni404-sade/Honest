import React, { useState } from 'react';
import { Wine, MessageSquare, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  BUSINESS_INFO,
  DINING_HIGHLIGHTS,
  RESORT_IMAGES,
  buildWhatsAppLink,
  openExternalLink,
} from '../data/resortData';
import { ResilientImage } from '../components/ResilientImage';

export const RestaurantPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [diningType, setDiningType] = useState('Assamese Traditional Thali');
  const [preferredDate, setPreferredDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid phone number.');
      return;
    }
    setError(null);

    const msg = [
      `Hello ${BUSINESS_INFO.name},`,
      `I would like to send a restaurant enquiry:`,
      ``,
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Dining Preference: ${diningType}`,
      `• Preferred Date: ${preferredDate || 'Flexible / Walk-in'}`,
      `• Guests: ${guests}`,
      `• Notes: ${notes.trim() || 'None'}`,
    ].join('\n');

    const url = buildWhatsAppLink(msg);
    setSubmittedUrl(url);
    openExternalLink(url);
  };

  return (
    <div className="pt-20 bg-[#0B0B0C] text-[#F5F2EB]">
      {/* Hero Intro */}
      <section className="py-16 md:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B]">
              Restaurant & Bar Service
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight text-balance">
              Regional Craft & Multi-Cuisine Dining
            </h1>
            <p className="text-base text-[#DDD7CB]/85 leading-relaxed">
              Our dining room welcomes resident guests, highway travellers, and local gatherings with honest culinary care—spanning Assamese traditional thalis, multi-cuisine dishes, tandoori platters, snacks, and a morning breakfast buffet.
            </p>
            <p className="text-xs text-[#DDD7CB]/65">
              Specific daily selections and dining timings are shared directly at the restaurant or upon enquiry.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden border border-[#C8A46B]/25">
              <ResilientImage
                src={RESORT_IMAGES.assameseThali}
                alt="Assamese traditional thali presentation at Honest Hotel N Resort"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Culinary Categories */}
      <section className="py-20 md:py-24 bg-[#141416] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B]">
              Culinary Offerings
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium">
              Crafted Across Five Dining Styles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DINING_HIGHLIGHTS.map((cat, idx) => (
              <div
                key={cat.id}
                className="bg-[#0B0B0C] border border-white/10 p-7 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <p className="text-xs text-[#C8A46B] uppercase tracking-[0.16em]">
                    0{idx + 1}. {cat.highlight}
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[#F5F2EB]">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[#DDD7CB]/80 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>
            ))}

            {/* Bar Service Card */}
            <div className="bg-[#0B0B0C] border border-[#C8A46B]/30 p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <p className="text-xs text-[#C8A46B] uppercase tracking-[0.16em] inline-flex items-center gap-2">
                  <Wine className="w-3.5 h-3.5" />
                  <span>Lounge & Beverage</span>
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#F5F2EB]">
                  Available Bar Service
                </h3>
                <p className="text-sm text-[#DDD7CB]/80 leading-relaxed">
                  An on-site bar service is available for resident and dining guests seeking evening refreshments in an orderly, comfortable lounge setting. Beverage selections and service hours are available directly at the property.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurant Photo Gallery */}
      <section className="py-20 bg-[#0B0B0C] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B]">
              Atmosphere & Table
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium">
              Inside the Dining Room
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="aspect-[4/3] overflow-hidden border border-white/10">
              <ResilientImage
                src={RESORT_IMAGES.restaurantInterior}
                alt="Honest Hotel N Resort restaurant dining area and bar counter"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden border border-white/10">
              <ResilientImage
                src={RESORT_IMAGES.assameseThali}
                alt="Traditional Assamese thali served on bell-metal tableware"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Restaurant Enquiry Section (Ivory Contrast) */}
      <section className="py-20 md:py-24 bg-[#F6F3EC] text-[#141416]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-3 mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8E6B32]">
              Table & Group Dining
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium">
              Restaurant Enquiry
            </h2>
            <p className="text-sm sm:text-base text-stone-700">
              Planning a family meal, group breakfast, or Assamese thali dining table? Send an enquiry directly to our restaurant desk via WhatsApp.
            </p>
          </div>

          {submittedUrl ? (
            <div className="p-7 bg-white border border-stone-300 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#8E6B32] shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-semibold">
                    Restaurant Enquiry Prepared
                  </h3>
                  <p className="text-sm text-stone-600">
                    Your dining enquiry has been formatted for WhatsApp. Table arrangements are confirmed directly by our restaurant team.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] bg-[#141416] text-[#F5F2EB] hover:bg-[#8E6B32] transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Open in WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedUrl(null)}
                      className="px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] border border-stone-300 text-stone-700 hover:border-stone-900 cursor-pointer"
                    >
                      New Enquiry
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-stone-200 p-6 sm:p-8 space-y-5">
              {error && (
                <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="rest-name" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-2">
                    Your Name
                  </label>
                  <input
                    id="rest-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-4 py-3 text-sm bg-white border border-stone-300 text-[#141416] focus:outline-none focus:border-[#8E6B32]"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="rest-phone" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    id="rest-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3 text-sm bg-white border border-stone-300 text-[#141416] tabular-nums focus:outline-none focus:border-[#8E6B32]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="rest-type" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-2">
                    Dining Preference
                  </label>
                  <select
                    id="rest-type"
                    value={diningType}
                    onChange={(e) => setDiningType(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-stone-300 text-[#141416] focus:outline-none focus:border-[#8E6B32]"
                  >
                    <option>Assamese Traditional Thali</option>
                    <option>Multi-Cuisine Dishes</option>
                    <option>Tandoori Platters</option>
                    <option>Snacks & Refreshments</option>
                    <option>Breakfast Buffet</option>
                    <option>Bar Lounge Enquiry</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="rest-date" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-2">
                    Preferred Date
                  </label>
                  <input
                    id="rest-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-stone-300 text-[#141416] tabular-nums focus:outline-none focus:border-[#8E6B32]"
                  />
                </div>
                <div>
                  <label htmlFor="rest-guests" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-2">
                    Guest Count
                  </label>
                  <input
                    id="rest-guests"
                    type="number"
                    min={1}
                    max={60}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-stone-300 text-[#141416] tabular-nums focus:outline-none focus:border-[#8E6B32]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="rest-notes" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-2">
                  Special Notes
                </label>
                <textarea
                  id="rest-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred meal time or dietary requests (optional)"
                  className="w-full px-4 py-3 text-sm bg-white border border-stone-300 text-[#141416] focus:outline-none focus:border-[#8E6B32]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] bg-[#141416] text-[#F5F2EB] hover:bg-[#8E6B32] transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Dining Enquiry via WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
