
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onBookNow }) {
  return (
    <footer className="bg-[#2B1E16] text-[#E8DDD0]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-[#463327] pb-12 md:grid-cols-12">

          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#6E5240] bg-[#36261D] text-[#E8DDD0]">
                <svg
                  viewBox="0 0 32 32"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M16 4C11 9 8.5 13.5 8.5 18a7.5 7.5 0 0 0 15 0c0-4.5-2.5-9-7.5-14Z" />
                  <path d="M16 12v13" strokeLinecap="round" />
                </svg>
              </span>

              <div>
                <p className="font-serif text-2xl font-semibold text-[#FCFBF8]">
                  GlowBook
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C8B29A]">
                  Glow &amp; Co. Salon • Colombo
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C7B5A5]">
              A quiet-luxury hair, skin, and bridal studio on Rosmead Place, Colombo 07. Thoughtful
              craftsmanship, clean botanicals, and unhurried hospitality.
            </p>

            <button
              type="button"
              onClick={() => onBookNow()}
              className="mt-6 cursor-pointer rounded-full border border-[#A67C52] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FCFBF8] transition-colors hover:bg-[#A67C52]"
            >
              Book an Appointment
            </button>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8B29A]">
              Explore
            </p>

            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#services" className="text-[#E8DDD0] transition-colors hover:text-white">
                  Services &amp; Pricing
                </a>
              </li>
              <li>
                <a href="#stylists" className="text-[#E8DDD0] transition-colors hover:text-white">
                  Meet Our Stylists
                </a>
              </li>
              <li>
                <a href="#about" className="text-[#E8DDD0] transition-colors hover:text-white">
                  About Our Salon
                </a>
              </li>
              <li>
                <a href="#offers" className="text-[#E8DDD0] transition-colors hover:text-white">
                  Special Offers
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-[#E8DDD0] transition-colors hover:text-white">
                  Reviews &amp; FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Colombo Studio Column */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8B29A]">
              Colombo 07 Studio
            </p>

            <ul className="mt-4 space-y-3 text-sm text-[#D8C7B4]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C52]" />
                <span>{SALON_INFO.address}</span>
              </li>

              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#A67C52]" />
                <a href="tel:+94112694820" className="hover:text-white">
                  {SALON_INFO.phone}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#A67C52]" />
                <a href={`mailto:${SALON_INFO.email}`} className="hover:text-white">
                  {SALON_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-[#D8C7B4] sm:flex-row">
          <p>
            © {CURRENT_YEAR} Glow &amp; Co. Salon (Pvt) Ltd • GlowBook Colombo.
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-[#E8DDD0] transition-colors hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
