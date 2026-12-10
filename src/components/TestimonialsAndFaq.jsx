
import { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../data/salonData';

export default function TestimonialsAndFaq() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? -1 : index));
  };

  const currentReview = TESTIMONIALS[activeSlide];

  return (
    <section id="testimonials" className="bg-[#FCFBF8] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Customer Testimonials Slider */}
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
            Guest Reflections
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#2B1E16] sm:text-4xl">
            Loved Across Colombo
          </h2>

          <div className="mt-8 flex min-h-[320px] flex-col justify-between rounded-[2rem] border border-[#E6DACB] bg-[#F5EFE6] p-8 shadow-[0_14px_38px_rgba(43,30,22,0.05)] sm:p-10">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1" aria-label={`${currentReview.rating} out of 5 stars`}>
                  {Array.from({ length: currentReview.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#A67C52] text-[#A67C52]"
                    />
                  ))}
                </div>
                <Quote className="h-7 w-7 text-[#D4C0AA]" aria-hidden="true" />
              </div>

              <blockquote
                key={currentReview.id}
                className="animate-fade-up mt-6 font-serif text-2xl font-medium leading-relaxed text-[#2B1E16] sm:text-[1.65rem]"
              >
                “{currentReview.quote}”
              </blockquote>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2D4C3] pt-6">
              <div>
                <p className="text-sm font-semibold text-[#2B1E16]">{currentReview.name}</p>
                <p className="text-xs text-[#6E5A4F]">
                  {currentReview.location} • {currentReview.service}
                </p>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  {TESTIMONIALS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View review ${idx + 1}`}
                      className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                        idx === activeSlide
                          ? 'w-6 bg-[#2B1E16]'
                          : 'w-2 bg-[#CBB9A4] hover:bg-[#8C6239]'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D8C7B4] bg-[#FCFBF8] text-[#2B1E16] transition-colors hover:bg-[#2B1E16] hover:text-[#FCFBF8]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D8C7B4] bg-[#FCFBF8] text-[#2B1E16] transition-colors hover:bg-[#2B1E16] hover:text-[#FCFBF8]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
            Before You Visit
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#2B1E16] sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-8 space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? 'border-[#C9B39B] bg-[#FAF6F0]'
                      : 'border-[#E8DDD0] bg-[#FCFBF8] hover:border-[#D8C7B4]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-[#2B1E16] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#8C6239] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-[#6E5A4F]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
