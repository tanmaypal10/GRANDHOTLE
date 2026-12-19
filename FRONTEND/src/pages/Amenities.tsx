import { PublicLayout } from "@/components/PublicLayout";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { Link } from "react-router-dom";
import { ArrowUpRight, Waves, Sparkles, Dumbbell, Trophy, Palmtree, Car } from "lucide-react";
import gallerySpa from "@/assets/gallery-spa.jpg";
import galleryPool from "@/assets/gallery-pool.jpg";

const amenities = [
  { icon: Sparkles, title: "Imperial Spa", desc: "Subterranean marble sanctuary — signature rituals, hammam, and couples' suites.", meta: "7 AM – 10 PM", link: "/guest-portal" },
  { icon: Waves, title: "Skyline Infinity Pool", desc: "40-metre edge above the city with private cabanas and sunset service.", meta: "6 AM – Midnight", link: "/guest-portal" },
  { icon: Dumbbell, title: "Summit Fitness", desc: "Technogym studio, altitude suite, and private trainers on request.", meta: "24 Hours", link: "/guest-portal" },
  { icon: Trophy, title: "Clay Tennis Courts", desc: "Two championship courts with evening lighting and club pro on weekends.", meta: "7 AM – 9 PM", link: "/guest-portal" },
  { icon: Palmtree, title: "Pool Cabanas", desc: "All-day private cabanas with refreshments and dedicated attendant.", meta: "Reservation Required", link: "/guest-portal" },
  { icon: Car, title: "Chauffeur & Transfers", desc: "House fleet of sedans and limousines; private airport meet & greet.", meta: "24 Hours", link: "/contact" },
];

const AmenitiesPage = () => (
  <PublicLayout>
    <Seo title="Amenities" description="Imperial Spa, infinity pool, fitness studio, tennis courts, and chauffeur service at GRAND HOTEL." />
    <PageHero
      eyebrow="Wellness & Leisure"
      title="Hotel Amenities"
      subtitle="Every facility is staffed, maintained, and composed for quiet indulgence."
      image={gallerySpa}
    />

    <section className="py-20 md:py-28 bg-ivory">
      <div className="container mx-auto px-4">
        <SectionHeading eyebrow="The Facilities" title="Wellness, Leisure & Service" />
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {amenities.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.06}>
              <div className="group h-full bg-white border border-black/5 p-8 hover:border-champagne/50 hover:shadow-[var(--shadow-elegant)] transition-all duration-500">
                <div className="flex items-start justify-between mb-5">
                  <a.icon className="h-6 w-6 text-champagne" />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">{a.meta}</span>
                </div>
                <h3 className="text-xl font-display font-medium text-ink mb-2">{a.title}</h3>
                <p className="text-sm text-[#858585] font-light leading-relaxed mb-5">{a.desc}</p>
                <Link to={a.link} className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-ink hover:text-champagne-deep transition-colors">
                  {a.link === "/guest-portal" ? "Book in Portal" : "Enquire"} <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="relative h-[50vh] overflow-hidden">
      <img src={galleryPool} alt="Skyline pool" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-ink/60" />
      <div className="relative h-full container mx-auto px-4 flex items-center justify-center text-center">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-ivory mb-4">Guests Enjoy Priority Access</h2>
          <p className="text-ivory/70 font-light max-w-lg mx-auto mb-8">
            Sign in to your guest portal to book spa rituals, cabanas, and tennis courts directly.
          </p>
          <Link
            to="/guest-portal"
            className="inline-block bg-ivory text-ink px-8 py-3.5 text-sm font-medium tracking-[0.15em] uppercase hover:bg-champagne transition-colors"
          >
            Open Guest Portal
          </Link>
        </Reveal>
      </div>
    </section>
  </PublicLayout>
);

export default AmenitiesPage;
