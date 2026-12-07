import React, { useState } from 'react';
import { Minus, Plus, Check, Maximize2, X } from 'lucide-react';
import { BUSINESS_INFO, ROOM_CATEGORIES, RoomCategory } from '../data/resortData';
import { ResilientImage } from '../components/ResilientImage';

interface RoomsPageProps {
  onOpenBooking: (presetCategory?: string, presetGuests?: number, presetNote?: string) => void;
}

interface RoomOccupancyState {
  adults: number;
  children: number;
  note: string;
  activeImageIndex: number;
}

export const RoomsPage: React.FC<RoomsPageProps> = ({ onOpenBooking }) => {
  const [roomStates, setRoomStates] = useState<Record<string, RoomOccupancyState>>(() => {
    const init: Record<string, RoomOccupancyState> = {};
    ROOM_CATEGORIES.forEach((room) => {
      init[room.id] = {
        adults: room.defaultAdults,
        children: room.defaultChildren,
        note: room.defaultOccupancyNote,
        activeImageIndex: 0,
      };
    });
    return init;
  });

  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string; caption: string } | null>(
    null
  );

  const updateRoomState = (id: string, patch: Partial<RoomOccupancyState>) => {
    setRoomStates((prev) => ({
      ...prev,
      [id]: { ...prev[id], ...patch },
    }));
  };

  const handleAction = (room: RoomCategory, actionLabel: 'Enquiry' | 'Availability Request') => {
    const st = roomStates[room.id];
    const totalGuests = st.adults + st.children;
    const summaryNote = `${actionLabel} — ${st.adults} Adult(s), ${st.children} Child(ren). Note: ${st.note}`;
    onOpenBooking(room.title, totalGuests, summaryNote);
  };

  return (
    <div className="pt-20 bg-[#0B0B0C] text-[#F5F2EB]">
      {/* Page Header */}
      <section className="py-16 md:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B]">
            Rooms & Suites
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium mt-3 leading-tight text-balance">
            Restful Sanctuaries in Langhin
          </h1>
          <p className="text-base text-[#DDD7CB]/80 mt-5 max-w-2xl leading-relaxed">
            Explore our four accommodation categories. Adjust your party occupancy details below and submit an enquiry or availability request directly to our reservations desk. Standard check-in is {BUSINESS_INFO.checkInTime} ({BUSINESS_INFO.operationsNote}).
          </p>
        </div>
      </section>

      {/* Individual Room Sections */}
      <div className="divide-y divide-white/10">
        {ROOM_CATEGORIES.map((room, index) => {
          const st = roomStates[room.id];
          const currentImg = room.images[st.activeImageIndex] || room.images[0];
          const isEven = index % 2 === 1;

          return (
            <section
              key={room.id}
              id={room.id}
              aria-labelledby={`${room.id}-title`}
              className={`py-16 md:py-24 ${isEven ? 'bg-[#141416]' : 'bg-[#0B0B0C]'}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  {/* Photo Gallery Column */}
                  <div className={`lg:col-span-6 space-y-4 ${isEven ? 'lg:order-2' : ''}`}>
                    <div className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-[#0B0B0C] group">
                      <ResilientImage
                        src={currentImg.src}
                        alt={currentImg.alt}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setLightboxImage(currentImg)}
                        aria-label={`View full size photograph for ${room.title}`}
                        className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-[#0B0B0C]/85 text-[#F5F2EB] border border-white/20 hover:border-[#C8A46B] transition-colors cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-[#C8A46B]" />
                        <span>View Photo</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {room.images.map((img, imgIdx) => {
                        const active = imgIdx === st.activeImageIndex;
                        return (
                          <button
                            key={img.caption}
                            type="button"
                            onClick={() => updateRoomState(room.id, { activeImageIndex: imgIdx })}
                            className={`relative aspect-[16/10] overflow-hidden border text-left transition-colors cursor-pointer ${
                              active
                                ? 'border-[#C8A46B]'
                                : 'border-white/10 opacity-70 hover:opacity-100'
                            }`}
                          >
                            <ResilientImage
                              src={img.src}
                              alt={img.alt}
                              className="w-full h-full object-cover"
                            />
                            <span className="sr-only">{img.caption}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Room Details & Editable Occupancy Column */}
                  <div className={`lg:col-span-6 space-y-8 ${isEven ? 'lg:order-1' : ''}`}>
                    <div className="space-y-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A46B]">
                        0{index + 1}. {room.subtitle}
                      </p>
                      <h2
                        id={`${room.id}-title`}
                        className="font-serif text-3xl sm:text-4xl font-medium text-[#F5F2EB]"
                      >
                        {room.title}
                      </h2>
                      <p className="text-sm sm:text-base text-[#DDD7CB]/85 leading-relaxed">
                        {room.description}
                      </p>
                    </div>

                    {/* Available Amenities (Factual Only) */}
                    <div className="space-y-3 pt-4 border-t border-white/10">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC394]">
                        Available Features & Operations
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#DDD7CB]/85">
                        {room.amenities.map((amenity) => (
                          <li key={amenity} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#C8A46B] shrink-0 mt-0.5" />
                            <span>{amenity}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-[#DDD7CB]/60 pt-1">
                        Tariffs and room availability are shared directly upon enquiry.
                      </p>
                    </div>

                    {/* Editable Occupancy Information */}
                    <div className="p-5 sm:p-6 bg-[#0B0B0C]/60 border border-white/10 space-y-4">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC394]">
                          Occupancy Information (Editable)
                        </h3>
                        <span className="text-xs text-[#DDD7CB]/70 tabular-nums">
                          Total: {st.adults + st.children} Guest(s)
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-center justify-between border border-white/15 px-3.5 py-2.5 bg-[#141416]">
                          <span className="text-xs text-[#DDD7CB]">Adults</span>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              aria-label={`Decrease adults for ${room.title}`}
                              onClick={() =>
                                updateRoomState(room.id, {
                                  adults: Math.max(1, st.adults - 1),
                                })
                              }
                              className="w-7 h-7 flex items-center justify-center border border-white/20 text-[#F5F2EB] hover:border-[#C8A46B] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-sm font-medium tabular-nums w-5 text-center">
                              {st.adults}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase adults for ${room.title}`}
                              onClick={() =>
                                updateRoomState(room.id, {
                                  adults: Math.min(12, st.adults + 1),
                                })
                              }
                              className="w-7 h-7 flex items-center justify-center border border-white/20 text-[#F5F2EB] hover:border-[#C8A46B] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between border border-white/15 px-3.5 py-2.5 bg-[#141416]">
                          <span className="text-xs text-[#DDD7CB]">Children</span>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              aria-label={`Decrease children for ${room.title}`}
                              onClick={() =>
                                updateRoomState(room.id, {
                                  children: Math.max(0, st.children - 1),
                                })
                              }
                              className="w-7 h-7 flex items-center justify-center border border-white/20 text-[#F5F2EB] hover:border-[#C8A46B] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-sm font-medium tabular-nums w-5 text-center">
                              {st.children}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase children for ${room.title}`}
                              onClick={() =>
                                updateRoomState(room.id, {
                                  children: Math.min(10, st.children + 1),
                                })
                              }
                              className="w-7 h-7 flex items-center justify-center border border-white/20 text-[#F5F2EB] hover:border-[#C8A46B] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor={`occ-note-${room.id}`}
                          className="block text-xs text-[#DDD7CB]/70 mb-1.5"
                        >
                          Occupancy Preference / Bedding Note
                        </label>
                        <input
                          id={`occ-note-${room.id}`}
                          type="text"
                          value={st.note}
                          onChange={(e) => updateRoomState(room.id, { note: e.target.value })}
                          className="w-full px-3.5 py-2 text-xs bg-[#141416] border border-white/15 text-[#F5F2EB] focus:outline-none focus:border-[#C8A46B]"
                        />
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3.5">
                      <button
                        type="button"
                        onClick={() => handleAction(room, 'Availability Request')}
                        className="px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Request Availability
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAction(room, 'Enquiry')}
                        className="px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] border border-white/25 text-[#F5F2EB] hover:border-[#C8A46B] hover:text-[#DFC394] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Enquire Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Room Photo Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#141416] border border-white/15 p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close photograph"
              className="absolute top-5 right-5 z-10 w-10 h-10 bg-black/75 border border-white/25 text-white flex items-center justify-center hover:border-[#C8A46B] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[16/10] overflow-hidden bg-black">
              <ResilientImage
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-xs text-[#DDD7CB]/80 pt-3 px-1">{lightboxImage.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
};
