import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { BookingBar } from "./BookingBar";
import heroImage from "@/assets/hotel-hero.jpg";

const ease = [0.22, 1, 0.36, 1] as const;

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-ink">
      {/* Cinematic backdrop */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src={heroImage}
          alt="Grand Hotel grand lobby"
          className="w-full h-full object-cover"
          fetchPriority="high"
        />
      </motion.div>
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />

      <div className="container mx-auto px-4 relative z-10 pt-40 pb-10">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="flex items-center gap-4 mb-8"
          >
            <span className="h-px w-12 bg-champagne" />
            <span className="text-[11px] md:text-xs uppercase tracking-[0.4em] text-champagne font-medium">
              Est. 1991 · A Five-Star Sanctuary
            </span>
          </motion.div>

          <h1 className="text-ivory">
            <motion.span
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35, ease }}
              className="block text-5xl md:text-7xl lg:text-[5.25rem] font-display font-medium leading-[1.04]"
            >
              Experience Luxury
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease }}
              className="block text-5xl md:text-7xl lg:text-[5.25rem] font-display font-medium leading-[1.04] italic text-champagne"
            >
              Beyond Expectations
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            className="mt-7 max-w-xl text-ivory/75 text-base md:text-lg font-light leading-relaxed"
          >
            GRAND HOTEL — where cinematic views, masterful service, and quiet
            grandeur converge into an unforgettable stay.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease }}
          className="mt-12 max-w-5xl"
        >
          <BookingBar />
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.4, repeat: Infinity }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 text-ivory/50 hidden md:block"
        aria-hidden
      >
        <ChevronDown className="h-5 w-5" />
      </motion.div>
    </section>
  );
};
