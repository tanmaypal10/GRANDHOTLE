import { motion, MotionProps } from "framer-motion";
import { ReactNode } from "react";

interface RevealProps extends MotionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

const prefersReduced =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const Reveal = ({ children, className, delay = 0, y = 32, ...rest }: RevealProps) => {
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
};
