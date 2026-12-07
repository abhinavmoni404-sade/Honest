import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { BookingEnquiryForm } from './BookingEnquiryForm';
import { BUSINESS_INFO } from '../data/resortData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetRoomCategory?: string;
  presetGuests?: number;
  presetSpecialRequest?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  presetRoomCategory,
  presetGuests,
  presetSpecialRequest,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-[#0B0B0C] border border-[#C8A46B]/30 p-6 sm:p-8 md:p-10 my-8">
        <div className="flex items-start justify-between gap-4 pb-6 mb-6 border-b border-white/10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A46B]">
              Direct Reservations Desk
            </p>
            <h2
              id="booking-modal-title"
              className="font-serif text-3xl sm:text-4xl font-medium text-[#F5F2EB] mt-1"
            >
              Request Your Stay
            </h2>
            <p className="text-xs text-[#DDD7CB]/70 mt-2">
              {BUSINESS_INFO.name} · Enquiries sent directly via WhatsApp ({BUSINESS_INFO.phoneDisplay})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking enquiry"
            className="inline-flex items-center justify-center w-10 h-10 text-[#DDD7CB] border border-white/15 hover:border-[#C8A46B] hover:text-[#F5F2EB] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <BookingEnquiryForm
          initialRoomCategory={presetRoomCategory}
          initialGuests={presetGuests}
          initialSpecialRequest={presetSpecialRequest}
        />
      </div>
    </div>
  );
};
