import React, { useState, useEffect } from "react";

interface SpeedRampTextProps {
  /** Array of phrases. Last phrase is the "punchline" typed at max speed. */
  phrases: string[];
  className?: string;
  style?: React.CSSProperties;
}

export function SpeedRampText({ phrases, className = "", style = {} }: SpeedRampTextProps) {
  const [displayText, setDisplayText] = useState("");
  const [phase, setPhase] = useState<"typing" | "punchline" | "hold">("typing");
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);

  useEffect(() => {
    if (!phrases || phrases.length === 0) return;

    let isActive = true;
    let currentTimeout: ReturnType<typeof setTimeout> | null = null;

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        currentTimeout = setTimeout(resolve, ms);
      });

    const runSequence = async () => {
      await wait(400);

      while (isActive) {
        for (let pIndex = 0; pIndex < phrases.length; pIndex++) {
          if (!isActive) return;

          const phrase = phrases[pIndex];
          const isLast = pIndex === phrases.length - 1;
          const progress = pIndex / (phrases.length - 1 || 1); // 0 → 1

          setCurrentPhraseIndex(pIndex);
          setPhase(isLast ? "punchline" : "typing");

          let builtString = "";

          for (let i = 0; i < phrase.length; i++) {
            if (!isActive) return;

            // Speed ramp: starts slow (~120ms), ramps to insanely fast (~8ms)
            // Non-linear easing so middle phrases are noticeably faster
            let baseDelay: number;
            if (isLast) {
              // Punchline: ultra-fast burst
              baseDelay = 12;
            } else {
              // Ramp from slow to fast across phrases
              const eased = Math.pow(progress, 1.8); // Exponential ease
              baseDelay = 140 - eased * 120; // 140ms → ~20ms
              // Also ramp within each phrase (accelerate as you type)
              const withinProgress = i / phrase.length;
              baseDelay -= withinProgress * 30;
            }

            // Add tiny human jitter
            const delay = Math.max(8, baseDelay + (Math.random() * 15 - 7));

            await wait(delay);

            builtString += phrase[i];
            setDisplayText(builtString);
          }

          if (!isActive) return;

          if (isLast) {
            // Hold the punchline
            setPhase("hold");
            await wait(4000);
          } else {
            // Brief pause between phrases, gets shorter as we speed up
            const pauseDuration = 600 - progress * 400; // 600ms → 200ms
            await wait(Math.max(150, pauseDuration));

            // Quick clear
            setDisplayText("");
            await wait(120);
          }
        }

        // Loop: reset
        if (!isActive) return;
        setDisplayText("");
        await wait(800);
      }
    };

    runSequence();

    return () => {
      isActive = false;
      if (currentTimeout) clearTimeout(currentTimeout);
    };
  }, [phrases]);

  const isPunchline = phase === "punchline" || phase === "hold";

  return (
    <span className={`relative inline-flex items-center ${className}`} style={style}>
      {/* Accessibility: Provide the full punchline/phrase to screen readers, hide typing fragments. */}
      <span className="sr-only">
        {phrases[currentPhraseIndex]}
      </span>
      <span
        aria-hidden="true"
        className={`transition-all duration-150 ${isPunchline ? "font-bold tracking-wider" : ""}`}
        style={{
          textShadow: isPunchline ? "0 0 20px rgba(198, 167, 94, 0.6)" : "none",
        }}
      >
        {displayText}
      </span>
      {/* Cursor - pulses slowly at start, rapid at speed, hidden on hold */}
      {phase !== "hold" && (
        <span
          className="ml-[0.15em] inline-block w-[0.45em] h-[1.1em] bg-gold"
          style={{
            animation: isPunchline
              ? "none"
              : `pulse ${1.2 - currentPhraseIndex * 0.25}s ease-in-out infinite`,
            opacity: isPunchline ? 1 : undefined,
          }}
        />
      )}
    </span>
  );
}
