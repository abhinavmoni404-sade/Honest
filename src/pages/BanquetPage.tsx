import React, { useState, useRef } from 'react';
import { MessageSquare, CheckCircle2, AlertCircle, Utensils, Calendar } from 'lucide-react';
import {
  BANQUET_EVENT_TYPES,
  BUSINESS_INFO,
  RESORT_IMAGES,
  buildWhatsAppLink,
  openExternalLink,
} from '../data/resortData';
import { ResilientImage } from '../components/ResilientImage';

export const BanquetPage: React.FC = () => {
  const formSectionRef = useRef<HTMLElement | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState(BANQUET_EVENT_TYPES[0].title);
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [requirements, setRequirements] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];

  const scrollToForm = (presetEvent?: string) => {
    if (presetEvent) setEventType(presetEvent);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit or international phone number.';
    }
    if (!eventType) {
      nextErrors.eventType = 'Please select an event type.';
    }
    if (!eventDate) {
      nextErrors.eventDate = 'Please choose an event date.';
    }
    const countNum = Number(guestCount);
    if (!guestCount || Number.isNaN(countNum) || countNum < 1) {
      nextErrors.guestCount = 'Please enter an estimated guest count.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const msg = [
      `Hello ${BUSINESS_INFO.name},`,
      `I would like to request a banquet & event quotation:`,
      ``,
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Event Type: ${eventType}`,
      `• Event Date: ${eventDate}`,
      `• Estimated Guest Count: ${guestCount}`,
      `• Requirements: ${requirements.trim() || 'Catering and venue quotation requested'}`,
      ``,
      `Please share availability and quotation details.`,
    ].join('\n');

    const url = buildWhatsAppLink(msg);
    setSubmittedUrl(url);
    openExternalLink(url);
  };

  return (
    <div className="pt-20 bg-[#0B0B0C] text-[#F5F2EB]">
      {/* Large Banquet Photography Hero */}
      <section className="relative py-20 md:py-28 border-b border-white/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B]">
              Banquet & Events
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight text-balance">
              Celebrations & Gatherings in Grand Composure
            </h1>
            <p className="text-base text-[#DDD7CB]/85 leading-relaxed">
              Designed for weddings, birthday celebrations, anniversaries, corporate meetings, and private gatherings in Langhin, with coordinated on-site catering tailored to your occasion.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollToForm()}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Request a Quotation</span>
              </button>
            </div>
          </div>

          <div className="aspect-[16/9] overflow-hidden border border-[#C8A46B]/25 bg-[#141416]">
            <ResilientImage
              src={RESORT_IMAGES.banquetHall}
              alt="Grand banquet hall at Honest Hotel N Resort arranged for a celebration"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Event Categories Showcase */}
      <section className="py-20 bg-[#141416] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B]">
              Occasions We Host
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium">
              Every Gathering Thoughtfully Arranged
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BANQUET_EVENT_TYPES.map((ev, idx) => (
              <div
                key={ev.id}
                className="bg-[#0B0B0C] border border-white/10 p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <p className="text-xs text-[#C8A46B] uppercase tracking-[0.16em]">
                    0{idx + 1}. Celebration & Hosting
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[#F5F2EB]">
                    {ev.title}
                  </h3>
                  <p className="text-sm text-[#DDD7CB]/80 leading-relaxed">
                    {ev.description}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => scrollToForm(ev.title)}
                    className="text-xs font-semibold uppercase tracking-[0.15em] text-[#DFC394] border-b border-[#C8A46B]/50 pb-1 hover:text-[#F5F2EB] transition-colors cursor-pointer"
                  >
                    Enquire for {ev.title}
                  </button>
                </div>
              </div>
            ))}

            {/* Event Catering Information Card */}
            <div className="bg-[#0B0B0C] border border-[#C8A46B]/30 p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs text-[#C8A46B] uppercase tracking-[0.16em] inline-flex items-center gap-2">
                  <Utensils className="w-3.5 h-3.5" />
                  <span>Catering Coordination</span>
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#F5F2EB]">
                  Event Catering Information
                </h3>
                <p className="text-sm text-[#DDD7CB]/80 leading-relaxed">
                  Our kitchen team provides dedicated event catering spanning Assamese traditional hospitality, multi-cuisine buffets, and tandoori starters. Arrangements and quotations are customized directly according to your guest count and preferences.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => scrollToForm()}
                  className="text-xs font-semibold uppercase tracking-[0.15em] text-[#DFC394] border-b border-[#C8A46B]/50 pb-1 hover:text-[#F5F2EB] transition-colors cursor-pointer"
                >
                  Request a Quotation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Enquiry Form (Ivory Contrast) */}
      <section ref={formSectionRef} className="py-20 md:py-28 bg-[#F6F3EC] text-[#141416]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-3 mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8E6B32]">
              Event Planning Desk
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium">
              Event Enquiry & Quotation Form
            </h2>
            <p className="text-sm sm:text-base text-stone-700">
              Share your event date, estimated guest count, and requirements. Your enquiry will open directly in WhatsApp ({BUSINESS_INFO.phoneDisplay}) so our events desk can respond with a custom quotation.
            </p>
          </div>

          {submittedUrl ? (
            <div className="bg-white border border-stone-300 p-7 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#8E6B32] shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-semibold">
                    Event Enquiry Ready on WhatsApp
                  </h3>
                  <p className="text-sm text-stone-600">
                    Your quotation request for <strong>{eventType}</strong> ({eventDate}, estimated {guestCount} guests) has been prepared. Venue availability and package quotations will be confirmed directly by {BUSINESS_INFO.shortName}.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] bg-[#141416] text-[#F5F2EB] hover:bg-[#8E6B32] transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedUrl(null)}
                      className="px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] border border-stone-300 text-stone-700 hover:border-stone-900 cursor-pointer"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="bg-white border border-stone-200 p-6 sm:p-8 md:p-10 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="event-name" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-2">
                    Name
                  </label>
                  <input
                    id="event-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 text-sm bg-white border border-stone-300 text-[#141416] focus:outline-none focus:border-[#8E6B32]"
                    required
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="event-phone" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    id="event-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3 text-sm bg-white border border-stone-300 text-[#141416] tabular-nums focus:outline-none focus:border-[#8E6B32]"
                    required
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="event-type" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-2">
                    Event Type
                  </label>
                  <select
                    id="event-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-stone-300 text-[#141416] focus:outline-none focus:border-[#8E6B32]"
                    required
                  >
                    {BANQUET_EVENT_TYPES.map((ev) => (
                      <option key={ev.id} value={ev.title}>
                        {ev.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="event-date" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-2">
                    Event Date
                  </label>
                  <input
                    id="event-date"
                    type="date"
                    min={todayStr}
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-stone-300 text-[#141416] tabular-nums focus:outline-none focus:border-[#8E6B32]"
                    required
                  />
                  {errors.eventDate && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.eventDate}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="event-guests" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-2">
                    Estimated Guest Count
                  </label>
                  <input
                    id="event-guests"
                    type="number"
                    min={1}
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    placeholder="e.g. 80"
                    className="w-full px-4 py-3 text-sm bg-white border border-stone-300 text-[#141416] tabular-nums focus:outline-none focus:border-[#8E6B32]"
                    required
                  />
                  {errors.guestCount && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.guestCount}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="event-requirements" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-2">
                  Requirements
                </label>
                <textarea
                  id="event-requirements"
                  rows={4}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Share seating preferences, catering notes, room blocks, or ceremony schedule"
                  className="w-full px-4 py-3 text-sm bg-white border border-stone-300 text-[#141416] focus:outline-none focus:border-[#8E6B32]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] bg-[#141416] text-[#F5F2EB] hover:bg-[#8E6B32] transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Request Quotation via WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
