import { PublicLayout } from "@/components/PublicLayout";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { Award, HeartHandshake, Leaf, Landmark } from "lucide-react";
import hero from "@/assets/hotel-hero.jpg";
import roomPresidential from "@/assets/room-presidential.jpg";

const values = [
  { icon: Award, title: "Craftsmanship", desc: "Every corner is composed by artisans — from hand-tufted carpets to single-estate olive oil." },
  { icon: HeartHandshake, title: "Anticipatory Service", desc: "Our guests' preferences are remembered, not requested. Discretion is our signature." },
  { icon: Leaf, title: "Quiet Sustainability", desc: "Solar-heated water, zero single-use plastics, and a kitchen garden that supplies the brasserie." },
  { icon: Landmark, title: "Heritage", desc: "The building dates to 1928 — restored, never replicated. Original frescoes still grace the lobby." },
];

const AboutPage = () => (
  <PublicLayout>
    <Seo title="About Us" description="The story of GRAND HOTEL — three decades of hospitality, heritage architecture, and quiet luxury." />
    <PageHero
      eyebrow="Est. 1991"
      title="A Legacy Written in Gold"
      subtitle="What began as a twelve-room boarding house on the boulevard is today one of the country's most decorated five-star addresses."
      image={hero}
    />

    <section className="py-20 md:py-28 bg-ivory">
      <div className="container mx-auto px-4 max-w-4xl">
        <SectionHeading
          eyebrow="Our Story"
          title="Three Decades of Hospitality"
          subtitle="The founders believed luxury was not opulence — it was attention. That conviction still guides every shift."
        />
        <Reveal delay={0.1}>
          <div className="mt-12 space-y-6 text-[#555] font-light leading-relaxed text-lg">
            <p>
              In 1991, the Grand family opened the doors of a boutique residence with twelve rooms,
              one dining room, and a single rule: the guest's comfort outranks everything else.
              Word travelled. By 2004 the hotel had tripled in size; by 2016, a full restoration
              revealed the building's original 1928 frescoes beneath decades of dropped ceilings.
            </p>
            <p>
              Today GRAND HOTEL stands as a study in restraint — limestone, brass, ivory, and
              champagne-gold accents arranged with the discipline of a gallery. Our guests include
              heads of state, laureates, and travellers who simply refuse to stay anywhere else.
            </p>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="py-20 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[hero, roomPresidential].map((src, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="aspect-[4/3] overflow-hidden bg-sand">
                <img src={src} alt="Grand Hotel" loading="lazy" className="w-full h-full object-cover" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 md:py-28 bg-ivory">
      <div className="container mx-auto px-4">
        <SectionHeading eyebrow="Values" title="What We Hold Dear" />
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="h-full bg-white border border-black/5 p-7 hover:border-champagne/50 transition-colors duration-500">
                <v.icon className="h-6 w-6 text-champagne mb-4" />
                <h3 className="font-display text-lg text-ink mb-2">{v.title}</h3>
                <p className="text-sm text-[#858585] font-light leading-relaxed">{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  </PublicLayout>
);

export default AboutPage;
