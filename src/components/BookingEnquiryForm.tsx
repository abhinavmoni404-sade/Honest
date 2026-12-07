import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';
import {
  BUSINESS_INFO,
  ROOM_CATEGORIES,
  buildWhatsAppLink,
  openExternalLink,
} from '../data/resortData';

interface BookingEnquiryFormProps {
  initialRoomCategory?: string;
  initialGuests?: number;
  initialSpecialRequest?: string;
  onSubmitted?: () => void;
  variant?: 'dark' | 'light';
}

interface FormErrors {
  guestName?: string;
  phone?: string;
  checkInDate?: string;
  checkOutDate?: string;
  guests?: string;
  roomCategory?: string;
}

export const BookingEnquiryForm: React.FC<BookingEnquiryFormProps> = ({
  initialRoomCategory,
  initialGuests,
  initialSpecialRequest,
  variant = 'dark',
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guests, setGuests] = useState<string>(String(initialGuests || 2));
  const [roomCategory, setRoomCategory] = useState(
    initialRoomCategory || ROOM_CATEGORIES[0].title
  );
  const [specialRequests, setSpecialRequests] = useState(initialSpecialRequest || '');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string>('');

  useEffect(() => {
    if (initialRoomCategory) setRoomCategory(initialRoomCategory);
  }, [initialRoomCategory]);

  useEffect(() => {
    if (initialGuests) setGuests(String(initialGuests));
  }, [initialGuests]);

  useEffect(() => {
    if (initialSpecialRequest !== undefined) setSpecialRequests(initialSpecialRequest);
  }, [initialSpecialRequest]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!guestName.trim() || guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter the guest full name.';
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit or international phone number.';
    }

    if (!checkInDate) {
      nextErrors.checkInDate = 'Please select a check-in date.';
    }

    if (!checkOutDate) {
      nextErrors.checkOutDate = 'Please select a check-out date.';
    } else if (checkInDate && checkOutDate <= checkInDate) {
      nextErrors.checkOutDate = 'Check-out date must be after the check-in date.';
    }

    const guestCount = Number(guests);
    if (!guests || Number.isNaN(guestCount) || guestCount < 1 || guestCount > 30) {
      nextErrors.guests = 'Please specify a valid number of guests (1–30).';
    }

    if (!roomCategory) {
      nextErrors.roomCategory = 'Please select a room category.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = [
      `Hello ${BUSINESS_INFO.name},`,
      `I would like to submit a room booking enquiry:`,
      ``,
      `• Guest Name: ${guestName.trim()}`,
      `• Phone Number: ${phone.trim()}`,
      `• Check-in Date: ${checkInDate} (Standard check-in: ${BUSINESS_INFO.checkInTime})`,
      `• Check-out Date: ${checkOutDate}`,
      `• Number of Guests: ${guests}`,
      `• Room Category: ${roomCategory}`,
      `• Special Requests: ${specialRequests.trim() || 'None'}`,
      ``,
      `Please confirm availability and share further details.`,
    ].join('\n');

    const whatsappUrl = buildWhatsAppLink(message);
    setSubmittedUrl(whatsappUrl);
    setSubmittedSummary(message);
    openExternalLink(whatsappUrl);
  };

  const isLight = variant === 'light';
  const labelCls = `block text-xs font-semibold uppercase tracking-[0.14em] mb-2 ${
    isLight ? 'text-[#2C2C30]' : 'text-[#DFC394]'
  }`;
  const inputCls = `w-full px-4 py-3 text-sm border transition-colors focus:outline-none ${
    isLight
      ? 'bg-white border-stone-300 text-[#141416] placeholder:text-stone-400 focus:border-[#9E7B42]'
      : 'bg-[#141416] border-white/15 text-[#F5F2EB] placeholder:text-[#DDD7CB]/40 focus:border-[#C8A46B]'
  }`;

  if (submittedUrl) {
    return (
      <div
        className={`p-6 md:p-8 border ${
          isLight
            ? 'bg-white border-stone-300 text-[#141416]'
            : 'bg-[#141416] border-[#C8A46B]/30 text-[#F5F2EB]'
        }`}
        role="status"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#C8A46B] shrink-0 mt-0.5" />
          <div className="space-y-3">
            <h4 className="font-serif text-2xl font-semibold">
              Booking Enquiry Ready for WhatsApp
            </h4>
            <p className={`text-sm leading-relaxed ${isLight ? 'text-stone-600' : 'text-[#DDD7CB]/85'}`}>
              Your enquiry for <strong>{roomCategory}</strong> ({checkInDate} to {checkOutDate}) has been prepared for WhatsApp ({BUSINESS_INFO.phoneDisplay}).
            </p>
            <p className={`text-xs leading-relaxed ${isLight ? 'text-stone-500' : 'text-[#DDD7CB]/70'}`}>
              Please note: Submitting this enquiry does not automatically confirm room availability. Final reservation confirmation will be provided directly by {BUSINESS_INFO.shortName} (Standard check-in: {BUSINESS_INFO.checkInTime}; {BUSINESS_INFO.operationsNote}).
            </p>

            <pre
              className={`p-4 text-xs whitespace-pre-wrap font-sans border ${
                isLight
                  ? 'bg-stone-50 border-stone-200 text-stone-700'
                  : 'bg-[#0B0B0C] border-white/10 text-[#DDD7CB]/80'
              }`}
            >
              {submittedSummary}
            </pre>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Open WhatsApp Enquiry</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmittedUrl(null)}
                className={`px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer whitespace-nowrap ${
                  isLight
                    ? 'border-stone-300 text-stone-700 hover:border-stone-900'
                    : 'border-white/20 text-[#DDD7CB] hover:border-[#C8A46B]'
                }`}
              >
                Edit Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="booking-guest-name" className={labelCls}>
            Guest Name
          </label>
          <input
            id="booking-guest-name"
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Full name"
            className={inputCls}
            required
          />
          {errors.guestName && (
            <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.guestName}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="booking-phone" className={labelCls}>
            Phone Number
          </label>
          <input
            id="booking-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className={`${inputCls} tabular-nums`}
            required
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="booking-checkin" className={labelCls}>
            Check-In Date
          </label>
          <input
            id="booking-checkin"
            type="date"
            min={todayStr}
            value={checkInDate}
            onChange={(e) => setCheckInDate(e.target.value)}
            className={`${inputCls} tabular-nums`}
            required
          />
          {errors.checkInDate && (
            <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.checkInDate}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="booking-checkout" className={labelCls}>
            Check-Out Date
          </label>
          <input
            id="booking-checkout"
            type="date"
            min={checkInDate || todayStr}
            value={checkOutDate}
            onChange={(e) => setCheckOutDate(e.target.value)}
            className={`${inputCls} tabular-nums`}
            required
          />
          {errors.checkOutDate && (
            <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.checkOutDate}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="booking-guests" className={labelCls}>
            Number of Guests
          </label>
          <input
            id="booking-guests"
            type="number"
            min={1}
            max={30}
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className={`${inputCls} tabular-nums`}
            required
          />
          {errors.guests && (
            <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.guests}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="booking-room-category" className={labelCls}>
            Room Category
          </label>
          <select
            id="booking-room-category"
            value={roomCategory}
            onChange={(e) => setRoomCategory(e.target.value)}
            className={inputCls}
            required
          >
            {ROOM_CATEGORIES.map((room) => (
              <option key={room.id} value={room.title}>
                {room.title}
              </option>
            ))}
          </select>
          {errors.roomCategory && (
            <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.roomCategory}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="booking-requests" className={labelCls}>
          Special Requests
        </label>
        <textarea
          id="booking-requests"
          rows={3}
          value={specialRequests}
          onChange={(e) => setSpecialRequests(e.target.value)}
          placeholder="Arrival time, extra bedding preference, or dining note (optional)"
          className={inputCls}
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className={`text-xs ${isLight ? 'text-stone-500' : 'text-[#DDD7CB]/65'}`}>
          Standard check-in: {BUSINESS_INFO.checkInTime} · {BUSINESS_INFO.operationsNote}
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Send Booking Enquiry</span>
        </button>
      </div>
    </form>
  );
};
