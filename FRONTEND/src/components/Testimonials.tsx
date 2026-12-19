import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Star, Quote } from "lucide-react";
import { api } from "@/lib/api";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import "swiper/css";
import "swiper/css/pagination";

export const Testimonials = () => {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getTestimonials()
      .then(setTestimonials)
      .catch((err) => console.error("Error loading testimonials:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="py-16 text-center text-[#858585] font-light">Loading guest stories...</div>;
  }

  return (
    <section className="py-24 md:py-32 bg-sand/60">
      <div className="container mx-auto px-4">
        <SectionHeading eyebrow="Guest Stories" title="Voices From Our Suites" />

        <Reveal className="mt-16 max-w-4xl mx-auto">
          {testimonials.length > 0 ? (
            <Swiper
              modules={[Autoplay, Pagination]}
              autoplay={{ delay: 6000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              loop={testimonials.length > 1}
              spaceBetween={32}
              slidesPerView={1}
              className="!pb-14"
            >
              {testimonials.map((t, i) => (
                <SwiperSlide key={t._id || i}>
                  <figure className="bg-white border border-black/5 p-8 md:p-14 text-center relative">
                    <Quote className="h-9 w-9 text-champagne mx-auto mb-7 opacity-70" />
                    <blockquote className="text-lg md:text-2xl font-display italic text-ink/90 leading-relaxed mb-8">
                      “{t.text}”
                    </blockquote>
                    <div className="flex justify-center gap-1 mb-5">
                      {Array.from({ length: t.rating || 5 }).map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-champagne text-champagne" />
                      ))}
                    </div>
                    <figcaption>
                      <div className="font-semibold text-ink tracking-wide">{t.name}</div>
                      <div className="text-sm text-[#858585] mt-1">{t.role}</div>
                    </figcaption>
                  </figure>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <p className="text-center text-[#858585] font-light">Guest stories will appear here soon.</p>
          )}
        </Reveal>
      </div>
      <style>{`.swiper-pagination-bullet{background:#C5A46D!important;opacity:.35}.swiper-pagination-bullet-active{opacity:1!important;width:24px!important;border-radius:4px!important;transition:.3s}`}</style>
    </section>
  );
};
