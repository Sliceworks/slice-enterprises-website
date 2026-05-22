import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface WordMorphTextProps {
  words: string[];
  intervalDelay?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function WordMorphText({ 
  words, 
  intervalDelay = 3500, 
  className = "", 
  style = {} 
}: WordMorphTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!words || words.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % words.length);
    }, intervalDelay);

    return () => clearInterval(interval);
  }, [words, intervalDelay]);

  const currentWord = words[currentIndex] || "";
  const chars = currentWord.split("");

  return (
    <span className={`inline-flex items-center overflow-hidden ${className}`} style={style}>
      <AnimatePresence mode="popLayout" initial={false}>
        {chars.map((char, i) => (
          <motion.span
            // Binding key to EXACT index + char means shared letters 
            // (e.g. the first "C" in CONTACT and CONNECT) are persisted!
            key={`${i}-${char}`}
            layout
            initial={{ opacity: 0, y: 15, rotateX: -90 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -15, rotateX: 90 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 18,
              mass: 0.8,
              delay: i * 0.04, // Staggered letter-by-letter transition
              opacity: { duration: 0.3 }
            }}
            style={{
              display: "inline-block",
              whiteSpace: "pre",
              transformOrigin: "center center -10px"
            }}
            className="text-inherit"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </AnimatePresence>
    </span>
  );
}
