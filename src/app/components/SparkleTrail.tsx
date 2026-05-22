import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Sparkle {
  id: string;
  x: number;
  y: number;
  size: number;
  color: string;
  angle: number;
  velocity: number;
  lifeTime: number;
}

const SPARKLE_COLORS = ["#C6A75E", "#E5D2A0", "#FFFFFF", "#F9F3E4"]; // Gold and White variants

export function SparkleTrail() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const lastSpawnTime = useRef(0);
  const lastMousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Only run on client
    if (typeof window === "undefined") return;

    const createSparkle = (x: number, y: number, isBurst = false) => {
      const id = Math.random().toString(36).substring(2, 9);
      const color = SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
      
      // Base specs
      let size = Math.random() * 4 + 2; // 2px to 6px
      let angle = Math.random() * 360; // Random direction outward
      let velocity = Math.random() * 30 + 10; // Pixels per second drift
      let lifeTime = Math.random() * 0.4 + 0.5; // 0.5s to 0.9s duration

      // If hovering a button, make it a huge explosive burst sparkle
      if (isBurst) {
        size = Math.random() * 6 + 3;
        velocity = Math.random() * 100 + 50; 
        lifeTime = Math.random() * 0.5 + 0.6;
      }

      return { id, x, y, size, color, angle, velocity, lifeTime };
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      const x = e.clientX;
      const y = e.clientY;
      
      const dx = x - lastMousePos.current.x;
      const dy = y - lastMousePos.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      // Determine if we are hovering an interactive element
      const target = e.target as HTMLElement;
      const isHoveringInteractive = !!target.closest('button, a, input, select, textarea');

      // Rules for spawning
      // Spawn quickly if burst, otherwise throttle based on distance
      if (isHoveringInteractive) {
        // High spawn frequency for bursts (spawn 2-3 at a time)
        if (now - lastSpawnTime.current > 20 || distance > 5) {
          const newSparkles = [
            createSparkle(x, y, true),
            createSparkle(x, y, true),
          ];
          setSparkles(prev => [...prev.slice(-30), ...newSparkles]); // Keep max 32 for perf
          lastSpawnTime.current = now;
          lastMousePos.current = { x, y };
        }
      } else {
        // Standard trail: spacing-based so it doesn't clump when stationary
        if (distance > 15 || (now - lastSpawnTime.current > 150 && distance > 2)) {
          setSparkles(prev => [...prev.slice(-19), createSparkle(x, y, false)]); // Keep max 20 for perf
          lastSpawnTime.current = now;
          lastMousePos.current = { x, y };
        }
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      // Massive explosion on click
      const newSparkles = Array.from({ length: 8 }).map(() => createSparkle(e.clientX, e.clientY, true));
      setSparkles(prev => [...prev.slice(-20), ...newSparkles]);
    };

    // Cleanup dead sparkles periodically to prevent DOM bloat
    const cleanupInterval = setInterval(() => {
      setSparkles(prev => {
        // This is a rough cleanup just in case. The AnimatePresence handles exit, 
        // but removing from actual state array is good hygiene.
        // We'll just rely on the `.slice()` caps in the handlers for main array limits.
        return prev;
      });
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
        {sparkles.map((sparkle) => {
          // Calculate movement based on angle and velocity
          const rad = (sparkle.angle * Math.PI) / 180;
          const endX = sparkle.velocity * Math.cos(rad);
          // Add some gravity feeling (Y drifts slightly down more often, but angle still matters relative)
          const endY = (sparkle.velocity * Math.sin(rad)) + 20;

          return (
            <motion.div
              key={sparkle.id}
              initial={{
                opacity: 1,
                scale: 1,
                x: sparkle.x - sparkle.size / 2,
                y: sparkle.y - sparkle.size / 2,
              }}
              animate={{
                opacity: 0,
                scale: 0.2, // Shinks to tiny point
                x: sparkle.x + endX - sparkle.size / 2,
                y: sparkle.y + endY - sparkle.size / 2,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: sparkle.lifeTime,
                ease: "easeOut",
              }}
              className="absolute rounded-full pointer-events-none will-change-transform shadow-[0_0_8px_rgba(255,255,255,0.6)]"
              style={{
                width: sparkle.size,
                height: sparkle.size,
                backgroundColor: sparkle.color,
              }}
              onAnimationComplete={() => {
                // Remove from state cleanly once dead
                setSparkles(prev => prev.filter(p => p.id !== sparkle.id));
              }}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}
