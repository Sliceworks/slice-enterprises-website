import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface SmashTextProps {
  initialText: string;
  finalText: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function SmashText({ initialText, finalText, className = "", style = {} }: SmashTextProps) {
  const [phase, setPhase] = useState<"typing" | "frozen" | "smashed">("typing");
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    let isActive = true;
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      const typeNext = () => {
        if (!isActive) return;
        setVisibleCount((prev) => {
          if (prev >= initialText.length) {
            // Finished typing, transition to frozen
            timeout = setTimeout(() => {
              if (isActive) setPhase("frozen");
            }, 800);
            return prev;
          }
          // Type the next character
          timeout = setTimeout(typeNext, 40 + Math.random() * 50);
          return prev + 1;
        });
      };
      
      // Start typing after a short delay
      timeout = setTimeout(typeNext, 500);

    } else if (phase === "frozen") {
      // Freeze for a moment, then smash
      timeout = setTimeout(() => {
        if (isActive) setPhase("smashed");
      }, 900);

    } else if (phase === "smashed") {
      // Wait on the final revealed state, then loop back to typing
      timeout = setTimeout(() => {
        if (isActive) {
          setVisibleCount(0); // Reset letters
          setPhase("typing"); // Trigger loop
        }
      }, 5000);
    }

    return () => {
      isActive = false;
      clearTimeout(timeout);
    };
  }, [phase, initialText]);

  const letters = initialText.split('');

  return (
    <span className={`relative inline-block w-full ${className}`} style={style}>
      {/* Driver Element (Final Text) - sets layout constraints but hidden until smashed */}
      <span className="relative inline-block w-full">
         <motion.span
           className="inline-block w-full"
           initial={{ scale: 0.85, opacity: 0, filter: "blur(12px)" }}
           animate={{ 
             scale: phase === "smashed" ? 1 : 0.85, 
             opacity: phase === "smashed" ? 1 : 0, 
             filter: phase === "smashed" ? "blur(0px)" : "blur(12px)" 
           }}
           transition={{ duration: 0.9, ease: "easeOut", delay: phase === "smashed" ? 0.15 : 0 }}
         >
           {finalText}
         </motion.span>
      </span>

      {/* Initial Text Overlay - stays mounted for explosion physics */}
      <span 
        className="absolute inset-0 z-20 flex flex-wrap content-start transition-colors duration-300"
        style={{
          pointerEvents: phase === "smashed" ? "none" : "auto",
        }}
      >
         {letters.map((char, index) => {
            const isVisible = index < visibleCount;
            // Generate deterministic random physics for explosion
            const normalizedIndex = index / letters.length;
            const direction = normalizedIndex > 0.5 ? 1 : -1;
            
            const randX = (Math.sin(index * 123) * 120 * direction) + (Math.sin(index * 321) * 80);
            const randY = (Math.cos(index * 123) * -180) - 20;
            const randRot = Math.sin(index * 456) * 500 * direction;
            
            return (
              <motion.span
                key={index}
                className="inline-block"
                initial={false}
                animate={
                  phase === "typing" ? {
                    opacity: isVisible ? 1 : 0,
                    scale: 1,
                    x: 0,
                    y: 0,
                    filter: "blur(0px)",
                    color: "inherit"
                  } : phase === "frozen" ? {
                    // Frozen
                    opacity: 1,
                    scale: 1.05,
                    x: 0,
                    y: -2,
                    filter: "drop-shadow(0 0 10px rgba(255,255,255,0.7))",
                    color: "var(--foreground)",
                    transition: { duration: 0.2 }
                  } : {
                    // Smashed
                    opacity: 0,
                    scale: Math.random() * 0.4 + 0.4,
                    x: randX,
                    y: randY,
                    rotate: randRot,
                    filter: "blur(5px)",
                    transition: { 
                      duration: 0.7 + Math.random() * 0.3, 
                      ease: [0.19, 1, 0.22, 1] // Fast outward, slow ease
                    }
                  }
                }
                style={{
                  whiteSpace: char === " " ? "pre" : "normal",
                  transformOrigin: "center center"
                }}
              >
                {char}
              </motion.span>
            );
         })}
      </span>
    </span>
  );
}
