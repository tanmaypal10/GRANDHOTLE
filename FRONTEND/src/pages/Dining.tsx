import { PublicLayout } from "@/components/PublicLayout";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { Clock, Phone, MapPin, UtensilsCrossed } from "lucide-react";
import galleryRestaurant from "@/assets/gallery-restaurant.jpg";
import galleryPool from "@/assets/gallery-pool.jpg";

const restaurants = [
  {
    name: "Palace Dining Room",
    cuisine: "French Haute Cuisine",
    desc: "Our flagship — a Michelin-starred tasting menu composed nightly by Executive Chef Élise Marchand. Gold-leaf ceilings, a 12,000-bottle cellar, and tables spaced for absolute privacy.",
    hours: "Tue – Sat · 6:30 PM – 11:00 PM",
    image: galleryRestaurant,
    tag: "Signature",
  },
  {
    name: "The Brass Brasserie",
    cuisine: "Wood-Fired Contemporary",
    desc: "An all-day brasserie centred on a oak-fired hearth. Dry-aged steaks, whole Dover sole, and a raw bar shucked to order.",
    hours: "Daily · 7:00 AM – 11:00 PM",
    image: galleryPool,
    tag: "Casual Elegance",
  },
  {
    name: "Salon de Champagne",
    cuisine: "Afternoon & Evening Lounge",
    desc: "A velvet-and-brass salon pouring rare vintages by the glass, caviar service, and a dessert atelier led by our pâtissier.",
    hours: "Daily · 12:00 PM – 1:00 AM",
    image: galleryRestaurant,
    tag: "Lounge",
  },
];

const DiningPage = () => (
  <PublicLayout>
    <Seo title="Dining" description="Three restaurants at GRAND HOTEL — a Michelin-starred dining room, wood-fired brasserie, and champagne salon." />
    <PageHero
      eyebrow="Culinary"
      title="Dining at GRAND HOTEL"
      subtitle="Three kitchens, one obsession: ingredients treated with the reverence they deserve."
      image={galleryRestaurant}
    />

    <section className="py-20 md:py-28 bg-ivory">
      <div className="container mx-auto px-4 max-w-5xl space-y-16">
        {restaurants.map((r, i) => (
          <Reveal key={r.name}>
            <article className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div className="aspect-[4/3] overflow-hidden bg-sand">
                <img src={r.image} alt={r.name} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.3em] text-champagne-deep mb-3">{r.tag}</div>
                <h2 className="text-3xl font-display font-medium text-ink mb-1">{r.name}</h2>
                <div className="text-sm text-[#858585] italic mb-4">{r.cuisine}</div>
                <p className="text-[#555] font-light leading-relaxed mb-6">{r.desc}</p>
                <div className="flex items-center gap-2 text-sm text-[#555]">
                  <Clock className="h-4 w-4 text-champagne shrink-0" /> {r.hours}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>

    <section className="py-16 bg-ink text-ivory">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { icon: UtensilsCrossed, title: "Private Dining", desc: "The Boardroom seats 14 beneath a restored 1928 chandelier." },
            { icon: MapPin, title: "In-Room Dining", desc: "Full menus served to your suite until midnight, discreetly." },
            { icon: Phone, title: "Reservations", desc: "+1 (555) 010-2025 · dining@grandhotel.com" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <c.icon className="h-6 w-6 text-champagne mx-auto mb-4" />
              <h3 className="font-display text-xl mb-2">{c.title}</h3>
              <p className="text-sm text-ivory/60 font-light">{c.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  </PublicLayout>
);

export default DiningPage;
