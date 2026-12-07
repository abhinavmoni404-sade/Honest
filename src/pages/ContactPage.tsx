import React, { useState } from 'react';
import { Phone, Mail, MessageSquare, Clock, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppLink, openExternalLink } from '../data/resortData';
import { ResortMapSection } from '../components/ResortMapSection';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit or international phone number.');
      return;
    }
    if (!message.trim()) {
      setError('Please write a brief message regarding your enquiry.');
      return;
    }

    setError(null);
    const text = [
      `Hello ${BUSINESS_INFO.name},`,
      `New Contact Enquiry (${subject}):`,
      ``,
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Email: ${email.trim() || 'Not provided'}`,
      `• Message: ${message.trim()}`,
    ].join('\n');

    const url = buildWhatsAppLink(text);
    setSubmittedUrl(url);
    openExternalLink(url);
  };

  return (
    <div className="pt-20 bg-[#0B0B0C] text-[#F5F2EB]">
      {/* Header & Direct Channels */}
      <section className="py-16 md:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B]">
              Contact & Reservations
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium">
              Connect With Honest Hotel N Resort
            </h1>
            <p className="text-base text-[#DDD7CB]/80 leading-relaxed">
              Reach our reception and reservations desk directly by WhatsApp, telephone, or email.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#141416] border border-white/10 p-7 space-y-4">
              <Phone className="w-5 h-5 text-[#C8A46B]" />
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.16em] text-[#C8A46B]">
                  Telephone Desk
                </p>
                <p className="font-serif text-2xl tabular-nums">{BUSINESS_INFO.phoneDisplay}</p>
              </div>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border border-white/20 text-[#F5F2EB] hover:border-[#C8A46B] transition-colors"
              >
                Call Now
              </a>
            </div>

            <div className="bg-[#141416] border border-[#C8A46B]/30 p-7 space-y-4">
              <MessageSquare className="w-5 h-5 text-[#C8A46B]" />
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.16em] text-[#C8A46B]">
                  WhatsApp Concierge
                </p>
                <p className="font-serif text-2xl tabular-nums">{BUSINESS_INFO.phoneDisplay}</p>
              </div>
              <a
                href={buildWhatsAppLink(`Hello ${BUSINESS_INFO.name}, I would like to connect with the reception desk.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="bg-[#141416] border border-white/10 p-7 space-y-4">
              <Mail className="w-5 h-5 text-[#C8A46B]" />
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.16em] text-[#C8A46B]">
                  Email Reservations
                </p>
                <p className="font-serif text-xl sm:text-2xl break-all">{BUSINESS_INFO.email}</p>
              </div>
              <a
                href={BUSINESS_INFO.emailHref}
                className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border border-white/20 text-[#F5F2EB] hover:border-[#C8A46B] transition-colors"
              >
                Send Email
              </a>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#DDD7CB]/75">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C8A46B]" />
              <span>
                Standard Check-in: {BUSINESS_INFO.checkInTime} · {BUSINESS_INFO.operationsNote}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C8A46B]" />
              <span>{BUSINESS_INFO.address}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Forms Grid: Contact Enquiry + Room Booking Enquiry (Ivory Contrast) */}
      <section className="py-20 md:py-24 bg-[#F6F3EC] text-[#141416]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Enquiry Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8E6B32]">
                General Message
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium">
                Contact Enquiry Form
              </h2>
              <p className="text-sm text-stone-700">
                Have a question about directions, dining, or group arrangements? Send us a direct message via WhatsApp.
              </p>
            </div>

            {submittedUrl ? (
              <div className="bg-white border border-stone-300 p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#8E6B32] shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-semibold">Enquiry Prepared</h3>
                    <p className="text-sm text-stone-600">
                      Your message has been prepared for WhatsApp. Our team will respond directly.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#141416] text-[#F5F2EB] hover:bg-[#8E6B32]"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Open WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedUrl(null)}
                        className="px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border border-stone-300 text-stone-700 cursor-pointer"
                      >
                        New Message
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleContactSubmit}
                noValidate
                className="bg-white border border-stone-200 p-6 sm:p-7 space-y-4"
              >
                {error && (
                  <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-4 py-2.5 text-sm bg-white border border-stone-300 text-[#141416] focus:outline-none focus:border-[#8E6B32]"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-2.5 text-sm bg-white border border-stone-300 text-[#141416] tabular-nums focus:outline-none focus:border-[#8E6B32]"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-1.5">
                    Email (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 text-sm bg-white border border-stone-300 text-[#141416] focus:outline-none focus:border-[#8E6B32]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-1.5">
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-2.5 text-sm bg-white border border-stone-300 text-[#141416] focus:outline-none focus:border-[#8E6B32]"
                  >
                    <option>General Enquiry</option>
                    <option>Room Reservation</option>
                    <option>Restaurant & Bar Service</option>
                    <option>Banquet & Events</option>
                    <option>Directions & Highway Arrival</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How may we assist you?"
                    className="w-full px-4 py-2.5 text-sm bg-white border border-stone-300 text-[#141416] focus:outline-none focus:border-[#8E6B32]"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] bg-[#141416] text-[#F5F2EB] hover:bg-[#8E6B32] transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Message via WhatsApp</span>
                </button>
              </form>
            )}
          </div>

          {/* Room Booking Enquiry Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8E6B32]">
                Stay Enquiry
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium">
                Room Booking Enquiry
              </h2>
              <p className="text-sm text-stone-700">
                Submit your preferred dates and room category. Availability and final confirmation will be shared directly by our hotel desk.
              </p>
            </div>

            <div className="bg-white border border-stone-200 p-6 sm:p-8">
              <BookingEnquiryForm variant="light" />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Google Map Section */}
      <ResortMapSection />
    </div>
  );
};
