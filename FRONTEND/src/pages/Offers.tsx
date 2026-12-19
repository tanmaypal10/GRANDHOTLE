import { PublicLayout } from "@/components/PublicLayout";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { Link } from "react-router-dom";
import { Percent, Gift, CalendarDays, ArrowRight } from "lucide-react";

const offers = [
  {
    icon: Percent,
    tag: "Suite Escape",
    title: "25% Off Presidential Suites",
    desc: "Three nights in our signature suite include a private chef's table for two and daily pressing — our most requested privilege.",
    code: "GRAND25",
    terms: "Valid Sun–Thu · Book 14 days ahead · One per stay",
  },
  {
    icon: Gift,
    tag: "Romance",
    title: "The Honeymoon Atelier",
    desc: "Champagne and strawberries on arrival, a couples' spa ritual in the Imperial Suite, rose petals and a private terrace dinner.",
    code: "AMOUR",
    terms: "Valid with marriage certificate · 3+ nights · Anniversary returns welcome",
  },
  {
    icon: CalendarDays,
    tag: "Extended Stay",
    title: "Weekly Resident Rate",
    desc: "Seven nights or more: 20% off the bar, complimentary laundry, guaranteed late check-out, and a dedicated resident host.",
    code: "RESIDENT",
    terms: "Weekly billing · Minimum 7 nights · Subject to availability",
  },
  {
    icon: Gift,
    tag: "Family",
    title: "The Grand Family Escape",
    desc: "Connecting family suites at 20% off, kids' amenity welcome, and a private movie night in the Boardroom.",
    code: "FAMILY20",
    terms: "Valid school holidays · Children under 12 stay free",
  },
];

const OffersPage = () => (
  <PublicLayout>
    <Seo title="Special Offers" description="Exclusive rates and privileges when you book directly at GRAND HOTEL." />
    <PageHero
      eyebrow="Direct Booking Privileges"
      title="Special Offers"
      subtitle="Our best rates are always reserved for guests who book directly — with privileges that money can't list."
    />

    <section className="py-20 md:py-28 bg-ivory">
      <div className="container mx-auto px-4 max-w-5xl">
        <SectionHeading eyebrow="Current Promotions" title="Composed For You" />
        <div className="mt-14 space-y-6">
          {offers.map((o, i) => (
            <Reveal key={o.code} delay={i * 0.05}>
              <article className="group bg-white border border-black/5 p-7 md:p-9 flex flex-col md:flex-row gap-6 md:gap-10 hover:border-champagne/50 hover:shadow-[var(--shadow-elegant)] transition-all duration-500">
                <div className="shrink-0">
                  <div className="w-14 h-14 bg-sand flex items-center justify-center">
                    <o.icon className="h-6 w-6 text-champagne" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-champagne-deep">{o.tag}</span>
                    <h2 className="text-2xl font-display font-medium text-ink">{o.title}</h2>
                  </div>
                  <p className="text-[#555] font-light leading-relaxed mb-4 max-w-2xl">{o.desc}</p>
                  <p className="text-xs text-[#858585] tracking-wide mb-5">{o.terms}</p>
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="text-xs text-[#858585]">Use code <span className="font-semibold text-ink tracking-[0.15em]">{o.code}</span> at checkout or mention it to our reservations team.</span>
                    <Link
                      to="/rooms"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] font-medium text-ink border-b border-champagne/70 pb-0.5 hover:border-ink transition-colors"
                    >
                      Book Now <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  </PublicLayout>
);

export default OffersPage;
