
import { Calendar } from 'lucide-react';
import { STYLISTS } from '../data/salonData';

export default function StylistsSection({ onBookStylist }) {
  return (
    <section id="stylists" className="bg-[#F5EFE6] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
            Artisans of Beauty
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#2B1E16] sm:text-4xl lg:text-5xl">
            Meet Our Senior Stylists
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#6E5A4F] sm:text-base">
            Our Colombo team combines international London, Singapore, and Milan training with a
            deep understanding of Sri Lankan hair, skin tones, and bridal traditions.
          </p>
        </div>

        {/* Stylists Grid */}
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {STYLISTS.map((stylist) => {
            const firstName = stylist.name.split(' ')[0];
            return (
              <article
                key={stylist.id}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E4D7C8] bg-[#FCFBF8] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgba(43,30,22,0.09)]"
              >
                <div className="relative overflow-hidden bg-[#E8DDD0]">
                  <img
                    src={stylist.image}
                    alt={`${stylist.name} — ${stylist.role} at Glow & Co. Salon`}
                    width={672}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className={`aspect-[3/4] w-full object-cover object-top transition-transform duration-700 ${
                      stylist.id === 'amaya'
                        ? 'origin-top-right scale-[1.24] group-hover:scale-[1.29]'
                        : 'group-hover:scale-105'
                    }`}
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#FCFBF8]/92 px-3 py-1 text-[11px] font-semibold text-[#2B1E16] backdrop-blur-sm">
                    {stylist.experience}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C6239]">
                      {stylist.role}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#2B1E16]">
                      {stylist.name}
                    </h3>
                    <p className="mt-2 text-xs font-semibold text-[#4E3B30]">
                      {stylist.specialty}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#6E5A4F]">{stylist.bio}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookStylist({ stylistName: stylist.name })}
                    className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D8C7B4] bg-[#F5EFE6] px-4 py-2.5 text-sm font-semibold text-[#2B1E16] transition-all duration-300 hover:border-[#2B1E16] hover:bg-[#2B1E16] hover:text-[#FCFBF8]"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Book with {firstName}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
