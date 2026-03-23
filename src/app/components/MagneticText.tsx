import React, { useState, useEffect, useRef } from "react";

interface MagneticTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  disableMagnetic?: boolean;
}

export function MagneticText({ 
  text, 
  className = "", 
  style = {}, 
  disableMagnetic = false 
}: MagneticTextProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Initialize tracking array
  useEffect(() => {
    letterRefs.current = letterRefs.current.slice(0, text.length);
  }, [text]);

  // Typing effect
  useEffect(() => {
    if (!isTyping) {
      setVisibleCount(text.length);
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;
    const typeNext = () => {
      setVisibleCount((prev) => {
        if (prev >= text.length) {
          setIsTyping(false);
          return prev;
        }
        // Extremely fast typing for paragraphs (burst feel)
        timeout = setTimeout(typeNext, 8 + Math.random() * 15);
        return prev + 1;
      });
    };
    
    timeout = setTimeout(typeNext, 300); // initial delay before typing starts
    
    return () => clearTimeout(timeout);
  }, [text, isTyping]);

  const handlePointerDown = () => {
    if (isTyping) {
      // Instant typing burst on click
      setIsTyping(false);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (disableMagnetic || !containerRef.current) return;
    
    const { clientX, clientY } = e;
    const effectRadius = 140; // The magnetic pull range
    const maxPull = 0.4; // The strength of the pull (multiplier)

    letterRefs.current.forEach((ref) => {
      if (!ref) return;
      const rect = ref.getBoundingClientRect();
      
      // Center of each individual letter
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = clientX - centerX;
      const deltaY = clientY - centerY;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      if (distance < effectRadius) {
        // Calculate dynamic pull based on proximity
        const pullFactor = 1 - distance / effectRadius; // 1 at cursor, 0 at edge
        const pullX = deltaX * pullFactor * maxPull;
        const pullY = deltaY * pullFactor * maxPull;
        
        // Font weight distortion (bends and stretches visually)
        const baseWeight = 400;
        const maxWeight = 800;
        const weight = Math.round(baseWeight + pullFactor * (maxWeight - baseWeight));

        ref.style.transform = `translate(${pullX}px, ${pullY}px) scale(${1 + pullFactor * 0.15})`;
        ref.style.fontWeight = `${weight}`;
        ref.style.color = `var(--foreground)`; // Highlights slightly
        ref.style.textShadow = `0 4px 12px rgba(198, 167, 94, ${pullFactor * 0.6})`;
      } else {
        // Reset properties smoothly for letters outside the radius
        ref.style.transform = `translate(0px, 0px) scale(1)`;
        ref.style.fontWeight = "inherit";
        ref.style.color = "inherit";
        ref.style.textShadow = "none";
      }
    });
  };

  const handlePointerLeave = () => {
    if (disableMagnetic) return;
    // Smooth reset on mouse leave
    letterRefs.current.forEach((ref) => {
      if (!ref) return;
      ref.style.transform = `translate(0px, 0px) scale(1)`;
      ref.style.fontWeight = "inherit";
      ref.style.color = "inherit";
      ref.style.textShadow = "none";
    });
  };

  const interactionClass = disableMagnetic
    ? "touch-auto"
    : "cursor-crosshair touch-pan-y";

  return (
    <div 
      ref={containerRef}
      className={`relative ${interactionClass} select-none ${className}`}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
    >
      {text.split("").map((char, index) => {
        const isVisible = index < visibleCount;
        const renderedChar = char === " " ? "\u00A0" : char;
        return (
          <span
            key={index}
            ref={(el) => { letterRefs.current[index] = el; }}
            className="inline-block transition-all duration-[60ms] ease-out"
            style={{
              opacity: isVisible ? 1 : 0,
              willChange: disableMagnetic ? "opacity" : "transform, font-weight, color, text-shadow",
            }}
          >
            {renderedChar}
          </span>
        );
      })}
      
      {/* Blinking cursor at the end while typing */}
      {isTyping && (
        <span 
          className="inline-block w-[0.4em] h-[1.1em] bg-tech-blue animate-pulse align-middle ml-[2px]"
          style={{ verticalAlign: "baseline" }}
        />
      )}
    </div>
  );
}

