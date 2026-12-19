import { Link } from "react-router-dom";
import { ArrowUpRight, Percent, Gift, CalendarDays } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const offers = [
  {
    icon: Percent,
    tag: "Suite Escape",
    title: "25% Off Presidential Suites",
    desc: "Book three nights in our signature suite and receive a private chef's table for two, complimentary.",
    code: "GRAND25",
  },
  {
    icon: Gift,
    tag: "Romance",
    title: "The Honeymoon Atelier",
    desc: "Champagne on arrival, couples' spa ritual, and a private terrace dinner under the stars.",
    code: "AMOUR",
  },
  {
    icon: CalendarDays,
    tag: "Extended Stay",
    title: "Weekly Resident Rate",
    desc: "Guests staying seven nights or more enjoy 20% off the bar, laundry, and late check-out daily.",
    code: "RESIDENT",
  },
];

export const Offers = () => (
  <section id="offers" className="py-24 md:py-32 bg-white">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Special Offers"
        title="Composed For You"
        subtitle="Curated rates and privileges for those who book directly with GRAND HOTEL."
      />

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {offers.map((o, i) => (
          <Reveal key={o.code} delay={i * 0.1}>
            <div className="group relative h-full bg-ivory border border-black/5 p-8 hover:border-champagne/50 hover:shadow-[var(--shadow-elegant)] transition-all duration-500 flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <o.icon className="h-6 w-6 text-champagne" />
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#858585]">{o.tag}</span>
              </div>
              <h3 className="text-2xl font-display font-medium text-ink mb-3">{o.title}</h3>
              <p className="text-sm text-[#858585] font-light leading-relaxed mb-6 flex-1">{o.desc}</p>
              <div className="flex items-center justify-between pt-5 border-t border-black/5">
                <span className="text-xs tracking-[0.2em] text-ink/60">Code: <span className="text-champagne-deep text-ink font-semibold">{o.code}</span></span>
                <Link to="/offers" className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.15em] text-ink hover:text-champagne-deep transition-colors">
                  Details <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
