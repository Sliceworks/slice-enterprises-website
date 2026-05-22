import React, { useState, useEffect, useCallback } from "react";

const GLITCH_CHARS = "0123456789ABCDEF!@#$%^&*()_+{}:?><|/";

interface GlitchTextProps {
  text: string;
  enabled?: boolean;
  className?: string;
  doneClassName?: string;
  style?: React.CSSProperties;
}

export function GlitchText({ text, enabled = true, className = "", doneClassName = "", style = {} }: GlitchTextProps) {
  const [displayText, setDisplayText] = useState("");
  const [phase, setPhase] = useState<"idle" | "typing" | "glitching" | "correcting" | "done">("idle");
  const [isRGBSplit, setIsRGBSplit] = useState(false);

  const getRandomChar = useCallback(() => {
    return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
  }, []);

  useEffect(() => {
    if (!enabled) {
      setDisplayText(text);
      setPhase("done");
      return;
    }

    let isActive = true;

    const runSequence = async () => {
      // 1. Initial Typing Phase (with occasional "wrong" characters)
      setPhase("typing");
      let currentText = "";
      for (let i = 0; i < text.length; i++) {
        if (!isActive) return;
        await new Promise((resolve) => setTimeout(resolve, 80 + Math.random() * 50));
        
        // Occasional character error
        if (Math.random() > 0.85) {
          currentText += getRandomChar();
        } else {
          currentText += text[i];
        }
        setDisplayText(currentText);
      }
      
      if (!isActive) return;
      setPhase("done");

      // Loop glitching continuously
      while (isActive) {
        // Wait between glitches
        await new Promise((resolve) => setTimeout(resolve, 3000 + Math.random() * 5000));
        if (!isActive) return;

        // 2. Brief Glitch / Scramble Phase
        setPhase("glitching");
        setIsRGBSplit(true);
        
        for (let i = 0; i < 8; i++) {
          if (!isActive) return;
          await new Promise((resolve) => setTimeout(resolve, 60));
          const scrambled = text.split("").map(char => 
            Math.random() > 0.5 ? getRandomChar() : char
          ).join("");
          setDisplayText(scrambled);
        }

        if (!isActive) return;

        // 3. "Error -> Correction" Effect
        setPhase("correcting");
        // Intentionally show a "wrong" but similar version briefly
        const wrongText = text.replace(/[AEIOU]/g, (m) => GLITCH_CHARS[Math.floor(Math.random() * 5)]);
        setDisplayText(wrongText);
        await new Promise((resolve) => setTimeout(resolve, 400));
        
        if (!isActive) return;
        setIsRGBSplit(false);
        setDisplayText(text);
        setPhase("done");
      }
    };

    runSequence();

    return () => {
      isActive = false;
    };
  }, [text, enabled, getRandomChar]);

  if (!enabled) return <span className={`${className} ${doneClassName}`.trim()} style={style}>{text}</span>;

  return (
    <span 
      className={`relative inline-block ${className} ${phase === 'done' ? doneClassName : ''} ${phase === 'glitching' ? 'animate-pulse' : ''}`.trim()}
      style={{
        ...style,
        color: phase !== "done" ? "var(--foreground)" : undefined,
        fontFamily: phase !== 'done' ? 'monospace' : 'inherit',
        letterSpacing: phase !== 'done' ? '0.1em' : style.letterSpacing
      }}
    >
      {displayText}
      
      {isRGBSplit && (
        <>
          <span 
            className="absolute top-0 left-0 -translate-x-[2px] text-red-500/50 mix-blend-screen select-none pointer-events-none"
            style={{ clipPath: 'inset(10% 0 10% 0)' }}
          >
            {displayText}
          </span>
          <span 
            className="absolute top-0 left-0 translate-x-[2px] text-blue-500/50 mix-blend-screen select-none pointer-events-none"
            style={{ clipPath: 'inset(10% 0 10% 0)' }}
          >
            {displayText}
          </span>
        </>
      )}

      {/* Cursor effect */}
      {phase !== "done" && (
        <span className="ml-1 inline-block w-2.5 h-[1.2em] bg-primary animate-pulse align-middle" />
      )}
    </span>
  );
}
