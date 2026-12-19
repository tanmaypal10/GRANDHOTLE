import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles, Waves, UtensilsCrossed, Dumbbell, Palmtree } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const experiences = [
  {
    icon: Sparkles,
    title: "Imperial Spa",
    desc: "A subterranean sanctuary of marble and steam — signature rituals by therapists trained in Basel and Kyoto.",
    meta: "Open 7 AM – 10 PM",
    link: "/amenities",
    image: "/assets/gallery-spa.jpg",
  },
  {
    icon: UtensilsCrossed,
    title: "Palace Dining",
    desc: "Three restaurants, one obsession — a Michelin-starred tasting menu, a wood-fired brasserie, and a champagne salon.",
    meta: "Dinner · 6 PM – 11 PM",
    link: "/dining",
    image: "/assets/gallery-restaurant.jpg",
  },
  {
    icon: Waves,
    title: "Skyline Pool",
    desc: "A 40-metre infinity edge suspended above the city — cabanas, champagne service, and sunset ceremonies nightly.",
    meta: "Open 6 AM – Midnight",
    link: "/amenities",
    image: "/assets/gallery-pool.jpg",
  },
  {
    icon: Dumbbell,
    title: "Summit Fitness",
    desc: "Technogym-equipped studio, altitude-training suite, and private trainers available on request.",
    meta: "Open 24 Hours",
    link: "/amenities",
    image: "/assets/room-presidential.jpg",
  },
];

export const Experiences = () => (
  <section id="experiences" className="py-24 md:py-32 bg-white">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="The Grand Experience"
        title="A World Within the Hotel"
        subtitle="Beyond your suite lies a private universe of culinary artistry, restorative wellness, and celebrated leisure."
      />

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
        {experiences.map((e, i) => (
          <Reveal key={e.title} delay={i * 0.08}>
            <Link
              to={e.link}
              className="group relative block h-80 md:h-96 overflow-hidden bg-ink"
            >
              <img
                src={e.image}
                alt={e.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/10" />
              <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end text-ivory">
                <div className="flex items-center gap-3 mb-3">
                  <e.icon className="h-5 w-5 text-champagne" />
                  <span className="text-[11px] uppercase tracking-[0.25em] text-champagne/90">{e.meta}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-medium mb-2">{e.title}</h3>
                <p className="text-sm text-ivory/70 font-light leading-relaxed max-w-md mb-4">{e.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-ivory border-b border-champagne/60 pb-1 w-fit group-hover:border-champagne transition-colors">
                  Discover <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
