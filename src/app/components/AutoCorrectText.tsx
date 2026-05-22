import React, { useState, useEffect } from "react";

interface AutoCorrectTextProps {
  phrases: string[];
  className?: string;
  style?: React.CSSProperties;
}

export function AutoCorrectText({ phrases, className = "", style = {} }: AutoCorrectTextProps) {
  const [displayText, setDisplayText] = useState("");
  const [phase, setPhase] = useState<"typing" | "deleting" | "done">("typing");

  useEffect(() => {
    if (!phrases || phrases.length === 0) return;

    let isActive = true;
    let currentTimeout: ReturnType<typeof setTimeout> | null = null;

    const wait = (ms: number) => {
      return new Promise<void>((resolve) => {
        currentTimeout = setTimeout(resolve, ms);
      });
    };

    const runSequence = async () => {
      // Small initial delay before starting
      await wait(500);

      while (isActive) {
        for (let pIndex = 0; pIndex < phrases.length; pIndex++) {
          if (!isActive) break;
          
          const currentPhrase = phrases[pIndex];
          const isLastPhrase = pIndex === phrases.length - 1;

          // Typing Phase
          setPhase("typing");
          let currentString = "";
          
          for (let i = 0; i < currentPhrase.length; i++) {
            if (!isActive) return;
            
            // Base typing speed plus random variance
            let delay = 40 + Math.random() * 60;
            
            const char = currentPhrase[i];
            const nextChar = currentPhrase[i + 1];

            // Hesitation pauses (human-like)
            // 1. Pause at word boundaries occasionally
            if (char === " " && Math.random() > 0.6) {
              delay += 150 + Math.random() * 200;
            }
            // 2. Hesitate right before typing emojis like ❌ or ✅
            if (nextChar === "❌" || nextChar === "✅" || char === "❌" || char === "✅") {
              delay += 350 + Math.random() * 200;
            }

            await wait(delay);

            currentString += char;
            setDisplayText(currentString);
          }

          if (isLastPhrase) {
            if (!isActive) return;
            setPhase("done");
            
            // Wait comfortably on the complete final sentence
            await wait(3500 + Math.random() * 1500);
          } else {
            // Processing / Realizing phase (Wait before deleting error)
            if (!isActive) return;
            await wait(1000 + Math.random() * 600);
          }

          if (!isActive) return;

          // Deleting Phase
          // Emotion: starts hesitant, then deletes quickly
          setPhase("deleting");
          let deleteDelay = 90; // moderate start
          
          for (let i = currentString.length; i > 0; i--) {
            if (!isActive) return;
            
            await wait(deleteDelay);
            
            // Speed up as we delete (frustration / momentum)
            if (deleteDelay > 20) {
              deleteDelay -= 12;
              if (deleteDelay < 20) deleteDelay = 20;
            }

            currentString = currentString.slice(0, -1);
            setDisplayText(currentString);
          }
          
          // Wait before typing the next phrase
          if (!isActive) return;
          await wait(300 + Math.random() * 200);
        }
      }
    };

    runSequence();

    return () => {
      isActive = false;
      if (currentTimeout) clearTimeout(currentTimeout);
    };
  }, [phrases]);

  return (
    <span className={`relative inline-flex items-center ${className}`} style={style}>
      {/* Accessibility: Provide the current full phrase to screen readers, hide the typing fragments. */}
      <span className="sr-only">{phrases.find(p => p.startsWith(displayText)) || displayText}</span>
      <span aria-hidden="true">{displayText}</span>
      {/* Blinking Cursor */}
      <span 
        className={`ml-[0.2em] inline-block w-[0.4em] h-[1.1em] bg-gold ${phase === "done" ? "hidden" : "animate-pulse"}`}
        style={{ opacity: phase === 'done' ? 0 : 1, transition: 'opacity 0.3s' }}
      />
    </span>
  );
}
