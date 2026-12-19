import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: "center" | "left";
}

export const SectionHeading = ({ eyebrow, title, subtitle, dark = false, align = "center" }: SectionHeadingProps) => (
  <Reveal className={align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className={`eyebrow mb-4 ${dark ? "!text-champagne" : ""}`}>{eyebrow}</div>
      <h2 className={`text-4xl md:text-5xl font-display font-medium leading-tight ${dark ? "text-ivory" : "text-ink"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-base md:text-lg font-light leading-relaxed ${dark ? "text-ivory/70" : "text-[#858585]"}`}>
          {subtitle}
        </p>
      )}
      <div className={`mt-6 h-px w-16 ${align === "center" ? "mx-auto" : ""} bg-champagne/70`} />
    </motion.div>
  </Reveal>
);
