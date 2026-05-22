import React, { useState } from "react";
import { motion, AnimatePresence, HTMLMotionProps } from "motion/react";

interface EnergyButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  theme?: "gold" | "blue";
}

export function EnergyButton({ 
  children, 
  className = "", 
  theme = "gold",
  onClick,
  ...props 
}: EnergyButtonProps) {
  const [isBursting, setIsBursting] = useState(false);

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    // Prevent multiple bursts or clicks while disabled
    if (isBursting || props.disabled) return;
    
    // Stop immediate form submission
    e.preventDefault();
    setIsBursting(true);
    
    // Play the full 600ms explosive burst sequence
    await new Promise(resolve => setTimeout(resolve, 600));
    
    if (onClick) onClick(e);

    // After animation, manually submit the form via standard browser API
    if (props.type === "submit") {
      const form = e.currentTarget.closest("form");
      if (form) {
        if (typeof form.requestSubmit === 'function') {
           form.requestSubmit();
        } else {
           form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
        }
      }
    }
    
    // Reset state in case the form doesn't unmount the button
    setIsBursting(false);
  };

  const isGold = theme === "gold";
  const glowColor = isGold ? "rgba(198, 167, 94, 0.4)" : "rgba(37, 99, 235, 0.4)";
  const intenseGlowColor = isGold ? "rgba(198, 167, 94, 0.8)" : "rgba(37, 99, 235, 0.8)";

  return (
    <motion.button
      onClick={handleClick}
      className={`relative overflow-hidden ${className}`}
      animate={{
        boxShadow: [
          `0 0 12px 0px ${glowColor}`,
          `0 0 20px 3px ${glowColor}`,
          `0 0 12px 0px ${glowColor}`
        ]
      }}
      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: `0 0 35px 8px ${intenseGlowColor}`,
        transition: { duration: 0.3 }
      }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {/* Charging Hover Background Brightening effect */}
      <motion.div
        className="absolute inset-0 z-0 opacity-0 mix-blend-overlay bg-white"
        whileHover={{ opacity: 0.2 }}
        transition={{ duration: 0.3 }}
      />

      {/* Button Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>

      {/* Click Burst Explosion Ripple */}
      <AnimatePresence>
        {isBursting && (
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full pointer-events-none z-20 will-change-transform"
            style={{ width: "200%", aspectRatio: "1/1" }}
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 1.5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  );
}
