import { type CSSProperties, useMemo, useRef, useState } from "react";
import { useScroll, useReducedMotion, useMotionValueEvent } from "motion/react";

interface ScrollBlendRevealHeadingProps {
  label?: string;
  title: string;
  description?: string;
  accentColor?: "gold" | "blue";
  align?: "left" | "center";
  className?: string;
  stickyTopClassName?: string;
}

interface RevealTextProps {
  text: string;
  className: string;
  baseCharClassName: string;
  activeCharClassName: string;
  style?: CSSProperties;
  progress: number;
  start: number;
  end: number;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function RevealText({
  text,
  className,
  baseCharClassName,
  activeCharClassName,
  style,
  progress,
  start,
  end,
}: RevealTextProps) {
  const chars = useMemo(() => [...text], [text]);
  const segmentProgress = clamp((progress - start) / Math.max(0.0001, end - start), 0, 1);
  const revealCount = Math.floor(chars.length * segmentProgress);

  return (
    <span className={className} style={style}>
      {chars.map((char, index) => {
        const isVisibleChar = index < revealCount;
        const content = char;

        return (
          <span
            key={`${char}-${index}`}
            className={isVisibleChar ? activeCharClassName : baseCharClassName}
          >
            {content}
          </span>
        );
      })}
    </span>
  );
}

export function ScrollBlendRevealHeading({
  label,
  title,
  description,
  accentColor = "gold",
  align = "center",
  className = "",
  stickyTopClassName = "top-20 md:top-24",
}: ScrollBlendRevealHeadingProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 82%", "end 35%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setProgress(latest);
  });

  const accentClass = accentColor === "blue" ? "text-tech-blue" : "text-gold";
  const lineClass = accentColor === "blue" ? "bg-tech-blue" : "bg-gold";

  if (prefersReducedMotion) {
    return (
      <div className={className}>
        <div className={align === "center" ? "text-center" : ""}>
          {label && (
            <p
              className={`${accentClass} tracking-widest mb-4`}
              style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.2em" }}
            >
              {label}
            </p>
          )}
          <h2
            className="text-foreground mb-4"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 600, lineHeight: 1.2 }}
          >
            {title}
          </h2>
          <div className={`w-16 h-0.5 ${lineClass} mb-6 ${align === "center" ? "mx-auto" : ""}`} />
          {description && (
            <p
              className={`text-muted-foreground whitespace-pre-line ${align === "center" ? "max-w-2xl mx-auto" : "max-w-xl"}`}
              style={{ fontSize: "15px", lineHeight: "1.8" }}
            >
              {description}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div ref={sectionRef} className={`relative min-h-[52vh] ${className}`}>
      <div className={`sticky ${stickyTopClassName}`}>
        <div className={align === "center" ? "text-center" : ""}>
          {label && (
            <p
              className={`${accentClass} tracking-widest mb-4 transition-opacity duration-300`}
              style={{
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.2em",
                opacity: clamp(progress * 1.6, 0.35, 1),
              }}
            >
              {label}
            </p>
          )}

          <h2
            className="mb-4 break-words [overflow-wrap:anywhere]"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 600, lineHeight: 1.2 }}
            aria-label={title}
          >
            <RevealText
              text={title}
              className="inline"
              baseCharClassName="text-foreground/25 transition-colors duration-200"
              activeCharClassName="text-foreground transition-colors duration-200"
              progress={progress}
              start={0}
              end={0.46}
            />
          </h2>

          <div
            className={`w-16 h-0.5 ${lineClass} mb-6 ${align === "center" ? "mx-auto" : ""}`}
            style={{ opacity: clamp((progress - 0.28) * 2.2, 0.15, 1) }}
          />

          {description && (
            <p
              className={`whitespace-pre-line break-words [overflow-wrap:anywhere] ${align === "center" ? "max-w-2xl mx-auto" : "max-w-xl"}`}
              style={{ fontSize: "15px", lineHeight: "1.8" }}
              aria-label={description}
            >
              <RevealText
                text={description}
                className="inline"
                baseCharClassName="text-muted-foreground/20 transition-colors duration-200"
                activeCharClassName="text-muted-foreground transition-colors duration-200"
                progress={progress}
                start={0.34}
                end={1}
              />
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
