import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface NumberParticle {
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

const NUMBERS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const TECH_COLORS = ["#2563EB", "#60A5FA", "#93C5FD", "#FDE047", "#FFFFFF"]; // Tech Blue + Gold variations

export function NumberTrail() {
  const [particles, setParticles] = useState<NumberParticle[]>([]);
  const lastSpawnTime = useRef(0);
  const lastMousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const createParticle = (x: number, y: number, isBurst = false): NumberParticle => {
      const id = Math.random().toString(36).substring(2, 9);
      const char = NUMBERS[Math.floor(Math.random() * NUMBERS.length)];
      const color = TECH_COLORS[Math.floor(Math.random() * TECH_COLORS.length)];
      
      let size = Math.random() * 8 + 12; // 12px to 20px
      let angle = Math.random() * 360; 
      let velocity = Math.random() * 20 + 5; 
      let lifeTime = Math.random() * 0.4 + 0.6; // 0.6s to 1.0s duration

      if (isBurst) {
        size = Math.random() * 12 + 16; 
        velocity = Math.random() * 80 + 40; 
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

      if (isHoveringInteractive) {
        if (now - lastSpawnTime.current > 30 || distance > 10) {
          const newParticles = [
            createParticle(x, y, true),
            createParticle(x, y, true),
          ];
          setParticles(prev => [...prev.slice(-30), ...newParticles]); 
          lastSpawnTime.current = now;
          lastMousePos.current = { x, y };
        }
      } else {
        if (distance > 20 || (now - lastSpawnTime.current > 200 && distance > 2)) {
          setParticles(prev => [...prev.slice(-19), createParticle(x, y, false)]);
          lastSpawnTime.current = now;
          lastMousePos.current = { x, y };
        }
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const newParticles = Array.from({ length: 12 }).map(() => createParticle(e.clientX, e.clientY, true));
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
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <AnimatePresence>
        {particles.map((particle) => {
          const rad = (particle.angle * Math.PI) / 180;
          const endX = particle.velocity * Math.cos(rad);
          const endY = (particle.velocity * Math.sin(rad)) - 10;

          return (
            <motion.span
              key={particle.id}
              initial={{
                opacity: 0.8,
                scale: 1,
                x: particle.x,
                y: particle.y,
              }}
              animate={{
                opacity: 0,
                scale: 0.4, 
                x: particle.x + endX,
                y: particle.y + endY,
                rotate: (Math.random() - 0.5) * 45 // Slight spin
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: particle.lifeTime,
                ease: "easeOut",
              }}
              className="absolute inline-block pointer-events-none font-mono font-bold will-change-transform drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
              style={{
                fontSize: particle.size,
                color: particle.color,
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
