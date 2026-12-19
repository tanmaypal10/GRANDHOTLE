import { useEffect, useState } from "react";
import { motion, useScroll, useReducedMotion } from "framer-motion";
import { ArrowUp, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-champagne origin-left z-[60]"
    />
  );
};

export const FloatingActions = () => {
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => navigate("/guest-portal")}
        className="p-4 bg-ink text-ivory hover:bg-champagne hover:text-ink transition-colors duration-300 shadow-[var(--shadow-luxury)]"
        aria-label="Concierge chat"
        title="Concierge"
      >
        <MessageCircle className="h-5 w-5" />
      </motion.button>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.06 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="p-3 bg-white border border-black/10 text-ink hover:border-champagne transition-colors shadow-md"
          aria-label="Back to top"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </div>
  );
};
