
import { useEffect, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { LOOKBOOK_CATEGORIES, LOOKBOOK_ITEMS } from '../data/salonData';
import { lockBodyScroll } from '../utils/scrollLock';

export default function StudioLookbook({ onBookLook }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const lightboxRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const skipRestoreFocusRef = useRef(false);

  const filteredItems =
    activeCategory === 'All'
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const unlockScroll = lockBodyScroll();
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
      } else if (e.key === 'Tab' && lightboxRef.current) {
        const focusable = lightboxRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      unlockScroll();
      if (!skipRestoreFocusRef.current && previousFocusRef.current?.focus) {
        previousFocusRef.current.focus();
      }
      skipRestoreFocusRef.current = false;
    };
  }, [lightboxIndex, filteredItems.length]);

  const openLightbox = (index) => {
    previousFocusRef.current = document.activeElement;
    setLightboxIndex(index);
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="lookbook" className="bg-[#FAF6F0] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
              Visual Inspiration
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#2B1E16] sm:text-4xl lg:text-5xl">
              Our Studio Lookbook
            </h2>
            <p className="mt-3 text-base text-[#5E4B41] sm:text-lg">
              A little inspiration for your next transformation.
            </p>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#6E5A4F]">
            Sample moodboard &amp; editorial inspiration curated to help you explore tones,
            silhouettes, and finishes before your consultation.
          </p>
        </div>

        {/* Category Filters */}
        <div
          className="mt-9 flex flex-wrap gap-2.5"
          role="group"
          aria-label="Filter lookbook inspiration by category"
        >
          {LOOKBOOK_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#2B1E16] text-[#FCFBF8] shadow-sm'
                    : 'border border-[#E4D7C8] bg-[#FCFBF8] text-[#5A463B] hover:border-[#CBB9A4] hover:bg-[#F5EFE6] hover:text-[#2B1E16]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry-Style Editorial Grid */}
        <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openLightbox(index)}
              aria-label={`Preview ${item.title} in lightbox`}
              className="group relative block w-full break-inside-avoid cursor-pointer overflow-hidden rounded-3xl border border-[#E6DACB] bg-[#EFE5D8] text-left shadow-[0_10px_28px_rgba(43,30,22,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(43,30,22,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A67C52]"
            >
              {/* Same Image Frame for Every Flyer */}
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.category}`}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ${
                    item.id === 'look-waves'
                      ? 'origin-top-right scale-[1.24] group-hover:scale-[1.29]'
                      : 'group-hover:scale-105'
                  }`}
                />
              </div>

              {/* Subtle Hover Overlay */}
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#2B1E16]/85 via-[#2B1E16]/20 to-transparent p-5 opacity-95 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                <div className="flex justify-end">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FCFBF8]/90 text-[#2B1E16] shadow-sm backdrop-blur-xs">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>

                <div>
                  <span className="inline-block rounded-full bg-[#FCFBF8]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C6239]">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#FCFBF8] sm:text-2xl">
                    {item.title}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1E16]/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lookbook-lightbox-title"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            ref={lightboxRef}
            className="animate-modal-reveal relative flex h-[85vh] max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] border border-[#4E3A2D] bg-[#FCFBF8] shadow-2xl md:h-auto md:max-h-[92vh] md:grid md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lookbook preview"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E4D7C8] bg-[#FCFBF8]/95 text-[#2B1E16] shadow-sm transition-colors hover:bg-[#2B1E16] hover:text-[#FCFBF8]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Enlarged Image */}
            <div className="relative flex h-[42vh] min-h-[220px] max-h-[360px] w-full shrink-0 items-center justify-center overflow-hidden bg-[#EFE5D8] md:col-span-7 md:h-[min(72vh,620px)] md:min-h-0 md:max-h-none md:w-auto md:shrink">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                width={activeItem.width}
                height={activeItem.height}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />

              {/* Previous / Next Controls */}
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous lookbook image"
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E4D7C8] bg-[#FCFBF8]/90 text-[#2B1E16] shadow-md transition-colors hover:bg-[#2B1E16] hover:text-[#FCFBF8]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next lookbook image"
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E4D7C8] bg-[#FCFBF8]/90 text-[#2B1E16] shadow-md transition-colors hover:bg-[#2B1E16] hover:text-[#FCFBF8]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Details Panel */}
            <div className="flex min-h-0 flex-1 flex-col justify-between overflow-y-auto p-6 sm:p-8 md:col-span-5 md:flex-none">
              <div>
                <div className="flex items-center justify-between gap-2 pr-10">
                  <span className="rounded-full bg-[#F5EFE6] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C6239]">
                    {activeItem.category}
                  </span>
                  <span className="text-xs font-medium text-[#6E5A4F]">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                </div>

                <h3
                  id="lookbook-lightbox-title"
                  className="mt-5 font-serif text-3xl font-semibold leading-snug text-[#2B1E16]"
                >
                  {activeItem.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#6E5A4F]">
                  {activeItem.caption}
                </p>
              </div>

              <div className="mt-8 space-y-3 border-t border-[#E8DDD0] pt-6">
                {onBookLook && (
                  <button
                    type="button"
                    onClick={() => {
                      const linkedService = activeItem.linkedService;
                      skipRestoreFocusRef.current = true;
                      setLightboxIndex(null);
                      onBookLook({ serviceName: linkedService });
                    }}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2B1E16] px-5 py-3 text-sm font-semibold text-[#FCFBF8] transition-colors hover:bg-[#3E2C22]"
                  >
                    <Calendar className="h-4 w-4 text-[#DFC7AC]" />
                    <span>Book This Look</span>
                  </button>
                )}

                <div className="flex items-center justify-between gap-2 text-xs text-[#6E5A4F]">
                  <span>Use arrow keys to browse</span>
                  <span>Press Esc to close</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
