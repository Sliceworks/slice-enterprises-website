import React, { useState, useEffect } from "react";

interface AIThinkingTextProps {
  thinkingLines: string[];
  finalText: string;
  className?: string;
  style?: React.CSSProperties;
}

export function AIThinkingText({ thinkingLines, finalText, className = "", style = {} }: AIThinkingTextProps) {
  const [phase, setPhase] = useState<"thinking" | "revealing" | "done">("thinking");
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [glitchResult, setGlitchResult] = useState(false);

  useEffect(() => {
    if (!thinkingLines || thinkingLines.length === 0) return;

    let isActive = true;
    let currentTimeout: ReturnType<typeof setTimeout> | null = null;

    const wait = (ms: number) => new Promise<void>(res => { currentTimeout = setTimeout(res, ms) });

    const runSequence = async () => {
      // initial delay
      await wait(500);

      while (isActive) {
        setPhase("thinking");
        setVisibleLines([]);
        let lines: string[] = [];

        // Loop through thinking logs quickly
        for (let i = 0; i < thinkingLines.length; i++) {
          if (!isActive) return;
          lines.push(`sys> ${thinkingLines[i]}`);
          if (lines.length > 2) lines.shift(); // keep 2 lines max
          setVisibleLines([...lines]);

          await wait(120 + Math.random() * 100); // Rapid processing speed
        }

        if (!isActive) return;
        setPhase("revealing");
        setVisibleLines([]);
        
        await wait(150);

        if (!isActive) return;
        setPhase("done");
        
        // Brief glitch effect on the final text reveal
        setGlitchResult(true);
        await wait(80);
        setGlitchResult(false);
        await wait(40);
        setGlitchResult(true);
        await wait(80);
        setGlitchResult(false);

        // Wait on the final highlighted state before looping
        await wait(5000);
      }
    };

    runSequence();

    return () => {
      isActive = false;
      if (currentTimeout) clearTimeout(currentTimeout);
    };
  }, [thinkingLines, finalText]);

  return (
    <div 
      className={`relative inline-flex flex-col justify-center overflow-hidden h-[2em] px-2 -ml-2 ${className}`}
      style={{
        ...style,
        verticalAlign: 'middle',
      }}
    >
      {/* Background processing effect during thinking */}
      {phase === "thinking" && (
        <div className="absolute inset-y-0 left-0 right-[-10px] z-0 bg-tech-blue/10 backdrop-blur-[2px] border-l-[3px] border-tech-blue animate-pulse" />
      )}
      
      <div className="relative z-10 flex flex-col justify-center h-full">
        {phase === "thinking" && visibleLines.map((line, index) => (
          <span 
            key={index} 
            className="text-tech-blue/80 font-mono whitespace-nowrap tracking-normal"
            style={{ 
              fontSize: "0.75em", 
              lineHeight: "1.1",
              textTransform: "lowercase",
              opacity: index === visibleLines.length - 1 ? 1 : 0.4,
            }}
          >
            {line}
          </span>
        ))}
        
        {phase === "revealing" && (
          <span className="text-tech-blue font-mono text-[0.8em] opacity-40 blur-[1px]">
            [resolving path...]
          </span>
        )}

        {phase === "done" && (
          <span 
            className={`text-tech-blue flex items-center gap-1.5 ${glitchResult ? 'translate-x-[2px] opacity-80 mix-blend-screen text-red-400' : ''}`} 
            style={{ textShadow: glitchResult ? "none" : "0 0 12px rgba(37, 99, 235, 0.45)" }}
          >
             <span className="text-tech-blue/60 select-none">→</span> {finalText}
          </span>
        )}
      </div>
    </div>
  );
}
