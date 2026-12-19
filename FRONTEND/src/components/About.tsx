import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import aboutImage from "@/assets/hotel-hero.jpg";

export const About = () => (
  <section id="about" className="py-24 md:py-32 bg-ivory overflow-hidden">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <Reveal className="relative">
          <div className="aspect-[4/5] overflow-hidden bg-sand">
            <img
              src={aboutImage}
              alt="Grand Hotel interior"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 md:-right-8 bg-ink text-ivory p-8 md:p-10 max-w-[240px]">
            <div className="font-display text-4xl text-champagne mb-1">35</div>
            <div className="text-[11px] uppercase tracking-[0.25em] text-ivory/60">Years of Excellence</div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            align="left"
            eyebrow="Our Story"
            title="A Legacy Written in Gold"
            subtitle="Since 1991, GRAND HOTEL has welcomed diplomats, artists, and dreamers — composing each stay as a quiet masterpiece of hospitality."
          />
          <Reveal delay={0.15}>
            <p className="text-[#555] font-light leading-relaxed mb-5">
              From the hand-laid marble of our grand lobby to the private vineyards that supply our
              cellar, every element of GRAND HOTEL was imagined to dissolve the boundary between
              hotel and home — and then surpass it.
            </p>
            <p className="text-[#555] font-light leading-relaxed mb-8">
              Our 320 rooms and suites overlook the coastline, each appointed with museum-grade art,
              Egyptian cotton linens, and service that anticipates rather than reacts.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-medium tracking-[0.15em] uppercase text-ink border-b border-champagne/70 pb-1 hover:border-ink transition-colors"
            >
              Discover Our Heritage <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);
