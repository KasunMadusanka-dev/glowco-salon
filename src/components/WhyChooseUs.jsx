
import { CalendarCheck, Leaf, MessageSquareHeart, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/salonData';

const ICONS = {
  consultations: MessageSquareHeart,
  'clean-luxury': Leaf,
  sanctuary: ShieldCheck,
  'glowbook-ease': CalendarCheck,
};

export default function WhyChooseUs() {
  return (
    <section className="bg-[#2B1E16] py-12 text-[#FCFBF8] sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8C7B4]">
              The Glow &amp; Co. Standard
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#FCFBF8] sm:text-4xl lg:text-5xl">
              Why Colombo Guests Choose Us
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#D8C7B4] sm:text-base">
            Luxury is found in the quiet details—from clean formulations to punctual, unhurried
            appointments.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((pillar, index) => {
            const Icon = ICONS[pillar.id] || Leaf;
            return (
              <div
                key={pillar.id}
                className="group rounded-3xl border border-[#493529] bg-[#36261D]/75 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#A67C52] hover:bg-[#3E2C22]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#493529] text-[#E8DDD0] transition-colors duration-300 group-hover:bg-[#A67C52] group-hover:text-[#FCFBF8]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-serif text-2xl font-medium text-[#C8B29A]">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-serif text-2xl font-semibold text-[#FCFBF8]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D8C7B4]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
