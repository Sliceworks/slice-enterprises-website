import React, { useRef, useState } from "react";
import { Link } from "react-router";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface MagneticGlowButtonProps {
  to: string;
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export function MagneticGlowButton({
  to,
  children,
  className = "",
  glowColor = "rgba(198, 167, 94, 0.6)", // Default gold glow
}: MagneticGlowButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Magnetic values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for magnetic pull
  const springConfig = { damping: 15, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  // Internal gradient position tracking
  const gradientX = useMotionValue(50);
  const gradientY = useMotionValue(50);
  const springGradientX = useSpring(gradientX, { damping: 20, stiffness: 200 });
  const springGradientY = useSpring(gradientY, { damping: 20, stiffness: 200 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    // Magnetic pull calculation (max 15px displacement)
    mouseX.set(distanceX * 0.3);
    mouseY.set(distanceY * 0.3);

    // Gradient position inside the button (0-100%)
    const localX = ((e.clientX - rect.left) / rect.width) * 100;
    const localY = ((e.clientY - rect.top) / rect.height) * 100;
    gradientX.set(localX);
    gradientY.set(localY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
    gradientX.set(50);
    gradientY.set(50);
  };

  return (
    <motion.div
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="inline-block relative group"
    >
      {/* Neon Glow Layer */}
      <motion.div
        className="absolute inset-0 rounded-lg blur-xl transition-opacity duration-300 pointer-events-none"
        style={{
          backgroundColor: glowColor,
          opacity: isHovered ? 0.8 : 0,
          scale: isHovered ? 1.1 : 1,
        }}
      />

      <Link
        to={to}
        ref={buttonRef}
        className={`relative flex items-center justify-center overflow-hidden rounded-lg px-8 py-3 bg-navy border border-gold/20 text-gold transition-colors duration-300 ${className}`}
        style={{
          boxShadow: isHovered ? `0 0 20px ${glowColor}` : "none",
        }}
      >
        {/* Shifting Inner Gradient */}
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at var(--grad-x) var(--grad-y), white, transparent)`,
            "--grad-x": useTransform(springGradientX, (v) => `${v}%`),
            "--grad-y": useTransform(springGradientY, (v) => `${v}%`),
          } as any}
        />

        <span className="relative z-10 font-semibold tracking-wide flex items-center gap-2">
          {children}
        </span>

        {/* Shimmer Effect */}
        <motion.div
          className="absolute inset-0 translate-x-[-100%] group-hover:animate-[shimmer_2s_infinite] pointer-events-none"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
          }}
        />
      </Link>

      <style>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </motion.div>
  );
}
