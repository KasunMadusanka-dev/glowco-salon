
import { ArrowRight, Tag } from 'lucide-react';
import { SPECIAL_OFFERS } from '../data/salonData';

export default function OffersSection({ onClaimOffer }) {
  return (
    <section id="offers" className="bg-[#F5EFE6] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
            Seasonal Curations
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#2B1E16] sm:text-4xl lg:text-5xl">
            Special Salon Offers
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#6E5A4F] sm:text-base">
            Thoughtfully paired ritual packages crafted for Colombo brides and midweek self-care
            afternoons.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {SPECIAL_OFFERS.map((offer) => (
            <article
              key={offer.id}
              className="group grid overflow-hidden rounded-[2rem] border border-[#E2D4C3] bg-[#FCFBF8] shadow-[0_14px_40px_rgba(43,30,22,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_52px_rgba(43,30,22,0.1)] sm:grid-cols-12"
            >
              <div className="relative overflow-hidden bg-[#E8DDD0] sm:col-span-5">
                <img
                  src={offer.image}
                  alt={`${offer.title} — ${offer.subtitle}`}
                  width={800}
                  height={597}
                  loading="lazy"
                  decoding="async"
                  className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-full"
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE6] px-3.5 py-1 text-xs font-semibold text-[#8C6239]">
                    <Tag className="h-3.5 w-3.5" />
                    {offer.badge}
                  </span>

                  <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-[#2B1E16] sm:text-3xl">
                    {offer.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#8C6239]">
                    {offer.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#6E5A4F]">
                    {offer.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E8DDD0] pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xl font-bold text-[#2B1E16]">{offer.price}</span>
                      <span className="text-sm text-[#6E5A4F] line-through">
                        {offer.originalPrice}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[#6E5A4F]">{offer.validity}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onClaimOffer({
                        serviceName: offer.linkedService,
                        offerId: offer.id,
                        offerTitle: offer.title,
                        offerPrice: offer.price,
                        offerOriginalPrice: offer.originalPrice,
                      })
                    }
                    className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2B1E16] px-5 py-3 text-sm font-semibold text-[#FCFBF8] transition-all duration-300 hover:bg-[#3E2C22]"
                  >
                    <span>Claim This Offer</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
