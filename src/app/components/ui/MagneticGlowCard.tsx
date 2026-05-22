import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";

interface MagneticGlowCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
}

export function MagneticGlowCard({ children, className = "", style, id }: MagneticGlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse position relative to the container for the gradient mask
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Mouse position relative to the center for magnetic physics
  const springConfig = { stiffness: 150, damping: 15, mass: 0.8 };
  const magneticX = useSpring(useMotionValue(0), springConfig);
  const magneticY = useSpring(useMotionValue(0), springConfig);
  // Optional 3D tilt
  const rotateX = useSpring(useMotionValue(0), springConfig);
  const rotateY = useSpring(useMotionValue(0), springConfig);

  const [isHovered, setIsHovered] = useState(false);

  // Define the magnetic pull strength
  const MAGNETIC_PULL = 0.08;
  const TILT_STRENGTH = 10;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();

    // Local coordinates for the gradient
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    // Center coordinates for magnetic pull and tilt
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const offsetX = e.clientX - cx;
    const offsetY = e.clientY - cy;

    magneticX.set(offsetX * MAGNETIC_PULL);
    magneticY.set(offsetY * MAGNETIC_PULL);
    
    // Tilt calculations (-1 to 1 based on position from center)
    const tiltX = (offsetY / (rect.height / 2)) * -TILT_STRENGTH;
    const tiltY = (offsetX / (rect.width / 2)) * TILT_STRENGTH;
    rotateX.set(tiltX);
    rotateY.set(tiltY);
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    magneticX.set(0);
    magneticY.set(0);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      id={id}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        x: magneticX,
        y: magneticY,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative group overflow-hidden ${className}`}
    >
      {/* ── Base Layer ── */}
      <div className="absolute inset-0 bg-navy z-0" />

      {/* ── Neon Hover Glow & Gradient Shift ── */}
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(198, 167, 94, 0.15),
              transparent 80%
            )
          `,
        }}
      />
      {/* ── Border Glow Hotspot ── */}
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-300 border border-gold/40 rounded-[inherit]"
        style={{
          opacity: isHovered ? 1 : 0,
          WebkitMaskImage: useMotionTemplate`
            radial-gradient(
              250px circle at ${mouseX}px ${mouseY}px,
              white,
              transparent
            )
          `,
          maskImage: useMotionTemplate`
            radial-gradient(
              250px circle at ${mouseX}px ${mouseY}px,
              white,
              transparent
            )
          `,
        }}
      />

      {/* ── Content Layer ── */}
      <div className="relative z-10 p-8 flex flex-col justify-center h-full">
        {children}
      </div>
    </motion.div>
  );
}
