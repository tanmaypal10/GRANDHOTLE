import { PublicLayout } from "@/components/PublicLayout";
import { Hero } from "@/components/Hero";
import { Rooms } from "@/components/Rooms";
import { Experiences } from "@/components/Experiences";
import { About } from "@/components/About";
import { Stats } from "@/components/Stats";
import { Offers } from "@/components/Offers";
import { Testimonials } from "@/components/Testimonials";
import { Gallery } from "@/components/Gallery";
import { Seo } from "@/components/Seo";

const Index = () => {
  return (
    <PublicLayout>
      <Seo title="Home" description="GRAND HOTEL — a five-star sanctuary of refined comfort, cinematic views, and masterful service." />
      <Hero />
      <Rooms />
      <Experiences />
      <About />
      <Stats />
      <Offers />
      <Testimonials />
      <Gallery />
    </PublicLayout>
  );
};

export default Index;
