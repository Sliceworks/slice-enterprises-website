import { type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface ZoomRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
  scale?: number;
}

export function ZoomReveal({
  children,
  className = "",
  delay = 0,
  once = true,
  scale = 0.92,
}: ZoomRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
