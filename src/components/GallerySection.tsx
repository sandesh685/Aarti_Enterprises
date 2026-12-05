import React, { useState, useEffect, useCallback } from 'react';
import { Expand, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { trackCtaClick } from '../utils/analytics';

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Studio Views' | 'Original Packaging';
  src: string;
  alt: string;
  caption: string;
  cropPosition?: 'left' | 'right' | 'center';
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'main-packaging',
    title: 'Main Product Packaging',
    category: 'Studio Views',
    src: '/images/studio/studio-box-front.jpg',
    alt: 'Main product packaging front box showing Nostril Piercing Tool UPGRADE on a studio pedestal',
    caption: 'Front panel of the supplied "Nostril Piercing Tool" outer box in studio presentation.',
  },
  {
    id: 'actual-tool',
    title: 'Actual Piercing Tool',
    category: 'Studio Views',
    src: '/images/studio/studio-tool-hero.jpg',
    alt: 'Actual disposable nostril piercing tool showing white body, teal collar, stud point, and frame guide',
    caption: 'Close-up view of the manually operated white disposable tool and translucent collar.',
  },
  {
    id: 'blister-packaging',
    title: 'Blister Packaging',
    category: 'Studio Views',
    src: '/images/studio/studio-blister-pack.jpg',
    alt: 'Two disposable nostril piercing tools sealed in clear individual blister packaging',
    caption: 'Individual clear blister-style packs housing two units as shown in the original photo.',
  },
  {
    id: 'blue-composition',
    title: 'Catalogue Studio Composition',
    category: 'Studio Views',
    src: '/images/studio/studio-blue-composition.jpg',
    alt: 'Blue studio composition featuring the Nostril Piercing Tool box alongside the unboxed manual device',
    caption: 'Combined box and tool presentation for B2B catalogue reference.',
  },
  {
    id: 'silver-series',
    title: 'Silver Series (Box Chart)',
    category: 'Original Packaging',
    src: '/images/studio/silver-series-chart.png',
    alt: 'Original packaging variant chart highlighting the Silver Series 2mm styles',
    caption: 'Silver Series column from the original box back panel showing 2mm reference styles.',
  },
  {
    id: 'golden-series',
    title: 'Golden Series (Box Chart)',
    category: 'Original Packaging',
    src: '/images/studio/golden-series-chart.png',
    alt: 'Original packaging variant chart highlighting the Golden Series 2mm styles',
    caption: 'Golden Series column from the original box back panel showing 2mm reference styles.',
  },
  {
    id: 'original-box-photo',
    title: 'Original Packaging Front Photo',
    category: 'Original Packaging',
    src: '/images/original/01_front_product_box.webp',
    alt: 'Unedited original photograph of the front product box',
    caption: 'Unedited supplier photograph of the front packaging panel.',
  },
  {
    id: 'top-packaging-view',
    title: 'Top Packaging Angle',
    category: 'Original Packaging',
    src: '/images/original/03_top_packaging_view.webp',
    alt: 'Original photograph of the top panel of the Nostril piercing tool box',
    caption: 'Top panel of the supplied box showing "UPGRADE / Nostril piercing tool".',
  },
  {
    id: 'packaging-details',
    title: 'Product Packaging Details',
    category: 'Original Packaging',
    src: '/images/original/04_usage_and_care_instructions.webp',
    alt: 'Original photograph of the side panel printed packaging details',
    caption: 'Side panel printed packaging details as photographed on the supplied box.',
  },
];

type FilterTab = 'All' | 'Studio Views' | 'Original Packaging';

export const GallerySection: React.FC = () => {
  const [filter, setFilter] = useState<FilterTab>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null;

  const handleClose = useCallback(() => setActiveIndex(null), []);
  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
  }, [filteredItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  return (
    <section id="product-gallery" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1765B5]">
              Authentic Visual Inspection
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D55] tracking-tight">
              Product Image Gallery
            </h2>
            <p className="text-base text-[#102D55]/75">
              Inspect both studio product views and the unedited original packaging photographs.
              Click any image to open the full-resolution viewer.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            className="inline-flex rounded-xl bg-[#F3F6FB] p-1 border border-[#102D55]/10 self-start"
            role="tablist"
            aria-label="Filter product gallery"
          >
            {(['All', 'Studio Views', 'Original Packaging'] as FilterTab[]).map((tab) => {
              const isSelected = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setFilter(tab);
                    setActiveIndex(null);
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-[#102D55] text-white shadow-xs'
                      : 'text-[#102D55]/75 hover:text-[#102D55]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Consistent 4:3 Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                trackCtaClick({
                  action: 'gallery_open',
                  section: 'gallery',
                  label: item.title,
                });
              }}
              className="group text-left rounded-2xl bg-[#F3F6FB] border border-[#102D55]/10 overflow-hidden shadow-card hover:shadow-elevated transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1765B5]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#102D55]/85 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1">
                    <Camera className="w-3 h-3 text-[#E9C65A]" aria-hidden="true" />
                    {item.category}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/95 text-[#102D55] shadow-sm flex items-center justify-center opacity-90 group-hover:opacity-100 group-hover:bg-[#1765B5] group-hover:text-white transition-colors">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-display text-sm font-bold text-[#102D55]">{item.title}</h3>
                <p className="mt-1 text-xs text-[#102D55]/70 line-clamp-2">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0A1A33]/92 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Image viewer: ${activeItem.title}`}
          onClick={handleClose}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#102D55]/10 bg-[#F3F6FB]">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#1765B5]">
                  {activeItem.category} ({activeIndex + 1} / {filteredItems.length})
                </p>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#102D55]">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-10 h-10 rounded-xl bg-white border border-[#102D55]/15 text-[#102D55] hover:bg-[#102D55] hover:text-white flex items-center justify-center transition-colors"
                aria-label="Close image viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative bg-[#0E2444] flex items-center justify-center max-h-[70vh] min-h-[300px]">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />

              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#102D55] shadow-md flex items-center justify-center transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#102D55] shadow-md flex items-center justify-center transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Caption */}
            <div className="px-6 py-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-sm text-[#102D55]/80">{activeItem.caption}</p>
              <span className="text-xs font-medium text-[#102D55]/60 shrink-0">
                Use ← / → or Esc
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
