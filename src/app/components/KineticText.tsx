import { useRef, useEffect, useState } from "react";

interface KineticTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  as?: keyof React.JSX.IntrinsicElements;
  effect?: "wave" | "float" | "breathe";
  staggerDelay?: number;
}

export function KineticText({
  text,
  className = "",
  style,
  as: Tag = "span",
  effect = "wave",
  staggerDelay = 0.06,
}: KineticTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Check for reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const letters = text.split("");

  return (
    <Tag
      ref={containerRef as React.Ref<any>}
      className={className}
      style={{ ...style, display: "inline-flex", flexWrap: "wrap" }}
    >
      {letters.map((letter, i) => (
        <span
          key={`${letter}-${i}`}
          style={{
            display: "inline-block",
            animation: isVisible
              ? `kinetic-letter-wave 2s ease-in-out ${i * staggerDelay}s infinite`
              : "none",
            opacity: isVisible ? 1 : 0,
            transition: `opacity 0.4s ease ${i * 0.02}s`,
            whiteSpace: letter === " " ? "pre" : "normal",
          }}
        >
          {letter === " " ? "\u00A0" : letter}
        </span>
      ))}
    </Tag>
  );
}
