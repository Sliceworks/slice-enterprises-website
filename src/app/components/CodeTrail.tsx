import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface CodeParticle {
  id: string;
  char: string;
  x: number;
  y: number;
  size: number;
  color: string;
  angle: number;
  velocity: number;
  lifeTime: number;
}

const SYMBOLS = ["<", ">", "/", "{", "}", "*", "#", "0", "1", "[]", "()", ";", "="];
const TECH_COLORS = ["#2563EB", "#60A5FA", "#93C5FD", "#FFFFFF", "#3B82F6"]; // Tech Blue variations

export function CodeTrail() {
  const [particles, setParticles] = useState<CodeParticle[]>([]);
  const lastSpawnTime = useRef(0);
  const lastMousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Only run on client
    if (typeof window === "undefined") return;

    const createParticle = (x: number, y: number, isBurst = false): CodeParticle => {
      const id = Math.random().toString(36).substring(2, 9);
      const char = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
      const color = TECH_COLORS[Math.floor(Math.random() * TECH_COLORS.length)];
      
      // Base specs
      let size = Math.random() * 8 + 10; // 10px to 18px font size
      let angle = Math.random() * 360; // Random direction outward
      let velocity = Math.random() * 20 + 5; // Pixels per second drift
      let lifeTime = Math.random() * 0.4 + 0.6; // 0.6s to 1.0s duration

      // High-energy burst from hovering buttons
      if (isBurst) {
        size = Math.random() * 12 + 14; // Larger text
        velocity = Math.random() * 80 + 40; // Faster streak
        lifeTime = Math.random() * 0.5 + 0.7;
      }

      return { id, char, x, y, size, color, angle, velocity, lifeTime };
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      const x = e.clientX;
      const y = e.clientY;
      
      const dx = x - lastMousePos.current.x;
      const dy = y - lastMousePos.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      const target = e.target as HTMLElement;
      const isHoveringInteractive = !!target.closest('button, a, input, select, textarea');

      // Throttled spawning logic
      if (isHoveringInteractive) {
        // High spawn frequency for bursts (spawn 2 at a time)
        if (now - lastSpawnTime.current > 25 || distance > 10) {
          const newParticles = [
            createParticle(x, y, true),
            createParticle(x, y, true),
          ];
          setParticles(prev => [...prev.slice(-30), ...newParticles]); // Cap at ~32
          lastSpawnTime.current = now;
          lastMousePos.current = { x, y };
        }
      } else {
        // Standard trail: spacing-based so it doesn't clump
        if (distance > 20 || (now - lastSpawnTime.current > 200 && distance > 2)) {
          setParticles(prev => [...prev.slice(-19), createParticle(x, y, false)]); // Cap at 20
          lastSpawnTime.current = now;
          lastMousePos.current = { x, y };
        }
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      // Massive code explosion on click
      const newParticles = Array.from({ length: 10 }).map(() => createParticle(e.clientX, e.clientY, true));
      setParticles(prev => [...prev.slice(-20), ...newParticles]);
    };

    const cleanupInterval = setInterval(() => {
      setParticles(prev => prev);
    }, 1000);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      clearInterval(cleanupInterval);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <AnimatePresence>
        {particles.map((particle) => {
          const rad = (particle.angle * Math.PI) / 180;
          // Calculate movement based on angle and velocity
          const endX = particle.velocity * Math.cos(rad);
          // Matrix-like code usually drifts steadily UP or DOWN, but adding 
          // a slight upward negative Y bias looks great for "tech float"
          const endY = (particle.velocity * Math.sin(rad)) - 15;

          return (
            <motion.span
              key={particle.id}
              initial={{
                opacity: 1,
                scale: 1,
                x: particle.x,
                y: particle.y,
              }}
              animate={{
                opacity: 0,
                scale: 0.5, // Shrinks smoothly
                x: particle.x + endX,
                y: particle.y + endY,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: particle.lifeTime,
                ease: "easeOut",
              }}
              className="absolute inline-block pointer-events-none font-mono font-bold will-change-transform drop-shadow-[0_0_8px_rgba(37,99,235,0.6)]"
              style={{
                fontSize: particle.size,
                color: particle.color,
                // Center the text origin slightly
                transformOrigin: "center center",
                marginLeft: "-0.5ch",
                marginTop: "-0.5em"
              }}
              onAnimationComplete={() => {
                setParticles(prev => prev.filter(p => p.id !== particle.id));
              }}
            >
              {particle.char}
            </motion.span>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
