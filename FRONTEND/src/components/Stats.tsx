import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { api } from "@/lib/api";
import { useState } from "react";

const Counter = ({ to, suffix }: { to: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.floor(v).toLocaleString() + suffix);

  useEffect(() => {
    if (inView) {
      const c = animate(count, to, { duration: 2.2, ease: "easeOut" });
      return c.stop;
    }
  }, [inView, to, count]);

  useEffect(() => rounded.on("change", (v) => { if (ref.current) ref.current.textContent = v; }), [rounded]);
  return <span ref={ref}>0{suffix}</span>;
};

export const Stats = () => {
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getStats()
      .then(setStats)
      .catch((err) => console.error("Error loading stats:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading || stats.length === 0) return null;

  return (
    <section className="py-20 md:py-24 bg-ink text-ivory relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #C5A46D 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="container mx-auto px-4 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s._id || s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="text-center"
            >
              <div className="text-4xl md:text-6xl font-display font-medium text-champagne mb-3">
                <Counter to={s.number} suffix={s.suffix} />
              </div>
              <div className="text-[11px] md:text-xs uppercase tracking-[0.25em] text-ivory/60">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
