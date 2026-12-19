import { ReactNode } from "react";
import { motion } from "framer-motion";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image?: string;
}

export const PageHero = ({ eyebrow, title, subtitle, image }: PageHeroProps) => (
  <section className="relative pt-36 pb-20 md:pt-44 md:pb-24 overflow-hidden bg-ink text-ivory">
    {image && (
      <>
        <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/70 to-ink" />
      </>
    )}
    <div className="container mx-auto px-4 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl"
      >
        <div className="eyebrow !text-champagne mb-5">{eyebrow}</div>
        <h1 className="text-4xl md:text-6xl font-display font-medium leading-tight">{title}</h1>
        {subtitle && <p className="mt-6 text-lg text-ivory/70 font-light leading-relaxed max-w-2xl">{subtitle}</p>}
        <div className="mt-8 h-px w-20 bg-champagne/70" />
      </motion.div>
    </div>
  </section>
);
