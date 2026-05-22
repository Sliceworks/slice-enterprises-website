import { type CSSProperties, type ElementType } from "react";
import { motion, useReducedMotion } from "motion/react";

interface ScrollTypewriterProps {
  text: string;
  className?: string;
  style?: CSSProperties;
  tag?: "h1" | "h2" | "h3" | "p";
  stagger?: number;
}

export function ScrollTypewriter({
  text,
  className = "",
  style,
  tag: Tag = "h2",
  stagger = 0.03,
}: ScrollTypewriterProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <Tag className={className} style={style}>
        {text}
      </Tag>
    );
  }

  /* Split into words → characters so we can preserve natural word-wrap */
  const words = text.split(" ");

  const MotionTag = motion.create(Tag as ElementType);

  return (
    <MotionTag
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ staggerChildren: stagger }}
    >
      {/* 
        Accessibility: 
        1. Provide the full text for screen readers in a visually hidden span.
        2. Hide the fragmented/animated characters from screen readers to avoid "alphabet soup".
      */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wi) => (
          <span key={wi} className="scroll-typewriter-word">
            {word.split("").map((char, ci) => (
              <motion.span
                key={`${wi}-${ci}`}
                className="scroll-typewriter-char"
                variants={{
                  hidden: { opacity: 0, y: 4 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                {char}
              </motion.span>
            ))}
            {/* Add space between words (except after the last word) */}
            {wi < words.length - 1 && (
              <motion.span
                className="scroll-typewriter-char"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1 },
                }}
                transition={{ duration: 0.01 }}
              >
                {"\u00A0"}
              </motion.span>
            )}
          </span>
        ))}
      </span>
    </MotionTag>
  );
}
