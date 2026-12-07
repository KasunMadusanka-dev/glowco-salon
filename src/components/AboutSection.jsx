import { ArrowRight, CheckCircle2 } from 'lucide-react';

const STUDIO_HIGHLIGHTS = [
  'Private sunlit facial and bridal dressing suites',
  'Complimentary Ceylon herbal infusions at every visit',
  'Shaded courtyard parking inside 42 Rosmead Place',
];

export default function AboutSection({ onBookNow }) {
  return (
    <section id="about" className="bg-[#FCFBF8] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Image Composition */}
        <div className="relative lg:col-span-6">
          <div className="overflow-hidden rounded-[2rem] border border-[#E6DACB] bg-[#F5EFE6] p-3 shadow-[0_20px_50px_rgba(43,30,22,0.08)]">
            <img
              src="/images/about-salon.webp"
              alt="Botanical amber serums, travertine tray, and cream towels at Glow & Co. Salon"
              width={800}
              height={597}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
            />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 rounded-2xl border border-[#E6DACB] bg-[#FAF6F0] p-4 sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:w-[88%] sm:shadow-lg">
            <div className="text-center">
              <p className="font-serif text-2xl font-semibold text-[#2B1E16]">2018</p>
              <p className="text-[11px] font-medium text-[#6E5A4F]">Founded in Colombo</p>
            </div>
            <div className="border-x border-[#E2D4C3] text-center">
              <p className="font-serif text-2xl font-semibold text-[#2B1E16]">12+</p>
              <p className="text-[11px] font-medium text-[#6E5A4F]">Certified Specialists</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-2xl font-semibold text-[#2B1E16]">4,200+</p>
              <p className="text-[11px] font-medium text-[#6E5A4F]">Annual Appointments</p>
            </div>
          </div>
        </div>

        {/* Story Copy */}
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
            About Our Salon
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#2B1E16] sm:text-4xl lg:text-[2.75rem]">
            A Calm Beauty Sanctuary in the Heart of Cinnamon Gardens.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#5E4B41]">
            Glow &amp; Co. Salon was founded on Rosmead Place with a simple wish: to replace noisy,
            rushed salon visits with thoughtful artistry and restorative stillness. Every chair,
            treatment room, and product shelf is curated to honor natural hair health and radiant
            skin.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#5E4B41]">
            Through <span className="font-semibold text-[#2B1E16]">GlowBook</span>, we bring that
            same clarity online—making it effortless to browse services, pick your trusted
            stylist, and plan your visit around your Colombo schedule.
          </p>

          <ul className="mt-6 space-y-3">
            {STUDIO_HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#3E2C22]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6239]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onBookNow()}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#2B1E16] px-6 py-3.5 text-sm font-semibold text-[#FCFBF8] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3E2C22]"
            >
              <span>Plan Your Visit</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <a
              href="#stylists"
              className="inline-flex items-center rounded-full border border-[#CBB9A4] px-6 py-3.5 text-sm font-semibold text-[#2B1E16] transition-colors hover:bg-[#F5EFE6]"
            >
              Meet the Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
