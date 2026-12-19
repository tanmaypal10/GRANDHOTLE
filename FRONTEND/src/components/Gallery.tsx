import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { api } from "@/lib/api";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export const Gallery = () => {
  const [images, setImages] = useState<any[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getGallery()
      .then(setImages)
      .catch((err) => console.error("Error loading gallery:", err))
      .finally(() => setLoading(false));
  }, []);

  const close = () => setActive(null);
  const step = (dir: number) =>
    setActive((a) => (a === null ? a : (a + dir + images.length) % images.length));

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (loading) {
    return <div className="py-16 text-center text-[#858585] font-light">Loading gallery...</div>;
  }

  return (
    <section id="gallery" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeading eyebrow="Gallery" title="Glimpses of GRAND HOTEL" subtitle="A visual essay of light, stone, and stillness." />

        {images.length === 0 ? (
          <p className="mt-16 text-center text-[#858585] font-light">Photography coming soon.</p>
        ) : (
          <div className="mt-16 columns-2 md:columns-3 gap-4 space-y-4">
            {images.map((img, i) => (
              <Reveal key={img._id || i} delay={(i % 6) * 0.05} className="break-inside-avoid">
                <button
                  onClick={() => setActive(i)}
                  className="group relative block w-full overflow-hidden bg-sand"
                  aria-label={img.alt || "Gallery image"}
                >
                  <img
                    src={img.src}
                    alt={img.alt || ""}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/25 transition-colors duration-500" />
                  {img.alt && (
                    <span className="absolute bottom-0 left-0 right-0 p-4 text-left text-ivory text-sm font-light bg-gradient-to-t from-ink/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                      {img.alt}
                    </span>
                  )}
                </button>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {active !== null && images[active] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-ink/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
          >
            <button className="absolute top-6 right-6 p-2.5 bg-white/10 hover:bg-white/20 text-ivory transition-colors" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            {images.length > 1 && (
              <>
                <button
                  className="absolute left-4 md:left-8 p-3 bg-white/10 hover:bg-white/20 text-ivory transition-colors"
                  onClick={(e) => { e.stopPropagation(); step(-1); }}
                  aria-label="Previous"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  className="absolute right-4 md:right-8 p-3 bg-white/10 hover:bg-white/20 text-ivory transition-colors"
                  onClick={(e) => { e.stopPropagation(); step(1); }}
                  aria-label="Next"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
            <motion.img
              key={images[active]._id || active}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              src={images[active].src}
              alt={images[active].alt || "Gallery preview"}
              className="max-w-full max-h-[85vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            {images[active].alt && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-ivory/80 text-sm font-light tracking-wide">
                {images[active].alt}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
