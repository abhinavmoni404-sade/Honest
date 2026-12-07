import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Play, Upload } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/resortData';
import { ResilientImage } from '../components/ResilientImage';

type GalleryFilter =
  | 'All'
  | 'Resort Exterior'
  | 'Guest Rooms'
  | 'Restaurant'
  | 'Banquet Hall'
  | 'Food Photography'
  | 'Video Gallery';

const CATEGORIES: GalleryFilter[] = [
  'All',
  'Resort Exterior',
  'Guest Rooms',
  'Restaurant',
  'Banquet Hall',
  'Food Photography',
  'Video Gallery',
];

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryFilter>('All');
  const [customItems, setCustomItems] = useState<GalleryItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allItems = [...customItems, ...GALLERY_ITEMS];

  const filteredItems =
    activeCategory === 'All'
      ? allItems
      : allItems.filter((item) => item.category === activeCategory);

  const handleCloseLightbox = useCallback(() => setLightboxIndex(null), []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseLightbox();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handleCloseLightbox, handlePrev, handleNext]);

  const handleUploadPhotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const added: GalleryItem[] = Array.from(files).map((file, idx) => ({
      id: `uploaded-${Date.now()}-${idx}`,
      category: activeCategory === 'All' || activeCategory === 'Video Gallery' ? 'Resort Exterior' : activeCategory,
      title: file.name.replace(/\.[^/.]+$/, ''),
      subtitle: 'Client Property Photograph',
      src: URL.createObjectURL(file),
      alt: `Client photograph: ${file.name}`,
    }));

    setCustomItems((prev) => [...added, ...prev]);
    e.target.value = '';
  };

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="pt-20 bg-[#0B0B0C] text-[#F5F2EB] min-h-screen">
      {/* Header */}
      <section className="py-16 md:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B]">
              Visual Archive
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium">
              Property & Culinary Gallery
            </h1>
            <p className="text-sm sm:text-base text-[#DDD7CB]/80 leading-relaxed">
              Browse architectural views, guest accommodations, dining presentations, banquet settings, and showcase reels.
            </p>
          </div>

          <div>
            <label className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] border border-[#C8A46B]/45 text-[#DFC394] hover:bg-[#C8A46B] hover:text-[#0B0B0C] transition-colors cursor-pointer whitespace-nowrap">
              <Upload className="w-4 h-4" />
              <span>Preview Client Photos</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleUploadPhotos}
                className="sr-only"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-8 border-b border-white/10 bg-[#141416]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Gallery categories">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-[#C8A46B] text-[#0B0B0C] border-[#C8A46B]'
                      : 'bg-transparent text-[#DDD7CB]/80 border-white/15 hover:border-[#C8A46B]/60 hover:text-[#F5F2EB]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredItems.length === 0 ? (
            <div className="py-16 text-center border border-white/10 bg-[#141416]">
              <p className="font-serif text-2xl text-[#F5F2EB]">
                No items in this category yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group text-left bg-[#141416] border border-white/10 hover:border-[#C8A46B]/50 transition-colors overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8A46B]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0B0B0C]">
                    <ResilientImage
                      src={item.src}
                      alt={item.alt}
                      className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
                        item.isVideoShowcase ? 'animate-ken-burns' : ''
                      }`}
                    />
                    {item.isVideoShowcase && (
                      <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                        <span className="w-14 h-14 flex items-center justify-center bg-[#0B0B0C]/85 border border-[#C8A46B] text-[#C8A46B]">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="text-xs text-[#C8A46B] uppercase tracking-[0.14em]">
                      {item.category}
                    </p>
                    <h2 className="font-serif text-xl font-medium text-[#F5F2EB]">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#DDD7CB]/70">{item.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Responsive Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={handleCloseLightbox}
        >
          <div
            className="relative w-full max-w-5xl bg-[#141416] border border-white/15 p-3 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10 mb-3">
              <div>
                <p className="text-xs text-[#C8A46B] uppercase tracking-[0.14em]">
                  {activeItem.category}
                </p>
                <h3 className="font-serif text-2xl text-[#F5F2EB]">{activeItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={handleCloseLightbox}
                aria-label="Close lightbox"
                className="w-10 h-10 flex items-center justify-center border border-white/20 text-[#F5F2EB] hover:border-[#C8A46B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] bg-black overflow-hidden">
              <ResilientImage
                src={activeItem.src}
                alt={activeItem.alt}
                className={`w-full h-full object-contain ${
                  activeItem.isVideoShowcase ? 'animate-ken-burns' : ''
                }`}
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/75 border border-white/20 text-white flex items-center justify-center hover:border-[#C8A46B] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/75 border border-white/20 text-white flex items-center justify-center hover:border-[#C8A46B] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="pt-3 flex items-center justify-between text-xs text-[#DDD7CB]/75">
              <span>{activeItem.subtitle}</span>
              <span className="tabular-nums">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
