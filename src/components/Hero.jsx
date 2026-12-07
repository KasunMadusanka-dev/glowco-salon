import { ArrowRight, Calendar, MapPin, Sparkles, Star } from 'lucide-react';

export default function Hero({ onBookNow }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#FCFBF8] via-[#FAF5EE] to-[#F5EFE6] pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-20"
    >
      {/* Subtle decorative warm glow */}
      <div
        className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-[#E8DDD0]/50 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left Editorial Copy */}
        <div className="animate-fade-up lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DFD0BE] bg-[#FCFBF8] px-4 py-1.5 text-xs font-medium tracking-wide text-[#6E5A4F] shadow-xs">
            <MapPin className="h-3.5 w-3.5 text-[#A67C52]" />
            <span>42 Rosmead Place • Cinnamon Gardens, Colombo 07</span>
          </div>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#2B1E16] sm:text-5xl lg:text-[3.75rem]">
            Quiet Luxury for Hair, Skin &amp; Bridal Artistry.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5E4B41] sm:text-lg">
            Welcome to <span className="font-semibold text-[#2B1E16]">GlowBook</span>, the bespoke
            appointment studio of{' '}
            <span className="font-semibold text-[#2B1E16]">Glow &amp; Co. Salon</span>. Step out of
            Colombo’s bustle into sunlit private suites crafted around unhurried care, clean
            botanical formulas, and timeless beauty.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onBookNow()}
              className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#2B1E16] px-7 py-4 text-sm font-semibold text-[#FCFBF8] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3E2C22] hover:shadow-lg"
            >
              <Calendar className="h-4 w-4 text-[#E8DDD0]" />
              <span>Book Appointment</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#CBB9A4] bg-[#FCFBF8]/80 px-7 py-4 text-sm font-semibold text-[#2B1E16] transition-all duration-300 hover:border-[#2B1E16] hover:bg-[#F5EFE6]"
            >
              <span>Explore Services &amp; Pricing</span>
            </a>
          </div>

          {/* Trust Bar */}
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E6DACB] pt-7 sm:gap-6">
            <div>
              <div className="flex items-center gap-1 text-[#2B1E16]">
                <span className="font-serif text-2xl font-semibold sm:text-3xl">4.9</span>
                <Star className="h-4 w-4 fill-[#A67C52] text-[#A67C52]" />
              </div>
              <p className="mt-1 text-xs text-[#6E5A4F]">480+ Colombo Guests</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-[#2B1E16] sm:text-3xl">8+ Yrs</p>
              <p className="mt-1 text-xs text-[#6E5A4F]">Colombo 07 Heritage</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-[#2B1E16] sm:text-3xl">100%</p>
              <p className="mt-1 text-xs text-[#6E5A4F]">Clean Botanical Care</p>
            </div>
          </div>
        </div>

        {/* Right Editorial Salon Photography */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            {/* Soft Cream Frame */}
            <div className="overflow-hidden rounded-[2rem] border border-[#E2D4C3] bg-[#EFE5D8] p-2.5 shadow-[0_24px_60px_rgba(43,30,22,0.12)] sm:p-3.5">
              <div className="overflow-hidden rounded-[1.5rem]">
                <img
                  src="/images/hero-salon.webp"
                  alt="Sunlit interior of Glow & Co. Salon in Colombo 07 featuring travertine counters and arched mirrors"
                  width={1000}
                  height={747}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* Floating Interactive Booking Card */}
            <button
              type="button"
              onClick={() => onBookNow({ serviceName: 'Signature Precision Cut & Silk Blowout' })}
              className="group mt-4 flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border border-[#E6DACB] bg-[#FCFBF8]/95 p-4 text-left shadow-[0_14px_35px_rgba(43,30,22,0.12)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#A67C52] sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0 sm:w-80"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5EFE6] text-[#8C6239]">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C6239]">
                    GlowBook Concierge
                  </p>
                  <p className="text-sm font-semibold text-[#2B1E16]">
                    Reserve your studio hour
                  </p>
                </div>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2B1E16] text-[#FCFBF8] transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
