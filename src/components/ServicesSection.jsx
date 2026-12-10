
import { useState } from 'react';
import { ArrowUpRight, Clock, Sparkles } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/salonData';

export default function ServicesSection({ onBookService }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="bg-[#FCFBF8] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
              Curated Treatment Menu
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#2B1E16] sm:text-4xl lg:text-5xl">
              Services &amp; Transparent Pricing
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6E5A4F] sm:text-base">
            Every treatment includes a tailored consultation, organic herbal tea service, and
            transparent Sri Lankan Rupee (LKR) pricing with no hidden add-ons.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap gap-2.5"
          role="group"
          aria-label="Filter salon services by category"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#2B1E16] text-[#FCFBF8] shadow-sm'
                    : 'border border-[#E4D7C8] bg-[#F5EFE6]/70 text-[#5A463B] hover:border-[#CBB9A4] hover:bg-[#EFE5D8] hover:text-[#2B1E16]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Interactive Service Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-3xl border border-[#E8DDD0] bg-[#FAF6F0] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9B39B] hover:bg-[#FCFBF8] hover:shadow-[0_18px_40px_rgba(43,30,22,0.07)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C6239]">
                    {service.category}
                  </span>
                  {service.popular && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E8DDD0] px-3 py-1 text-[11px] font-semibold text-[#2B1E16]">
                      <Sparkles className="h-3 w-3 text-[#8C6239]" />
                      Guest Favorite
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-[#2B1E16]">
                  {service.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#6E5A4F]">
                  {service.description}
                </p>
              </div>

              <div className="mt-7 border-t border-[#E6DACB] pt-5">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-lg font-semibold text-[#2B1E16]">{service.price}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E5A4F]">
                    <Clock className="h-3.5 w-3.5 text-[#A67C52]" />
                    <span>{service.duration}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onBookService({ serviceName: service.name })}
                  className="mt-4 flex w-full cursor-pointer items-center justify-between rounded-2xl border border-[#D8C7B4] bg-[#FCFBF8] px-4 py-3 text-sm font-semibold text-[#2B1E16] transition-all duration-300 group-hover:border-[#2B1E16] group-hover:bg-[#2B1E16] group-hover:text-[#FCFBF8]"
                >
                  <span>Book This Service</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
