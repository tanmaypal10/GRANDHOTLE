import { PublicLayout } from "@/components/PublicLayout";
import { PageHero } from "@/components/PageHero";
import { Gallery } from "@/components/Gallery";
import { Seo } from "@/components/Seo";
import { Reveal } from "@/components/Reveal";

const GalleryPage = () => (
  <PublicLayout>
    <Seo title="Gallery" description="A visual journey through GRAND HOTEL — suites, dining, spa, and architecture." />
    <PageHero
      eyebrow="Visual Journey"
      title="The Gallery"
      subtitle="Light, stone, water, and stillness — captured across the hotel."
    />
    <div className="pt-4">
      <Gallery />
    </div>
    <section className="pb-24 bg-white">
      <div className="container mx-auto px-4">
        <Reveal className="max-w-2xl mx-auto text-center">
          <p className="text-[#858585] font-light leading-relaxed">
            Every image above is part of the living hotel — refreshed seasonally by our in-house
            photographer. For private event galleries and press kits, please contact our concierge.
          </p>
        </Reveal>
      </div>
    </section>
  </PublicLayout>
);

export default GalleryPage;
