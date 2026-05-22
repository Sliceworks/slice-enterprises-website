import { ScrollTypewriter } from "./ScrollTypewriter";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  accentColor?: "gold" | "blue";
  typewriter?: boolean;
}

export function SectionHeading({ label, title, description, align = "center", accentColor = "gold", typewriter = false }: SectionHeadingProps) {
  const accentClass = accentColor === "blue" ? "text-tech-blue" : "text-gold";
  const lineClass = accentColor === "blue" ? "bg-tech-blue" : "bg-gold";

  return (
    <div className={align === "center" ? "text-center" : ""}>
      {label && (
        <p
          className={`${accentClass} tracking-widest mb-4`}
          style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.2em" }}
        >
          {label}
        </p>
      )}
      {typewriter ? (
        <ScrollTypewriter
          text={title}
          tag="h2"
          className="text-foreground mb-4"
          style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 600, lineHeight: 1.2 }}
        />
      ) : (
        <h2
          className="text-foreground mb-4"
          style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 600, lineHeight: 1.2 }}
        >
          {title}
        </h2>
      )}
      <div className={`w-16 h-0.5 ${lineClass} mb-6 ${align === "center" ? "mx-auto" : ""}`} />
      {description && (
        <p
          className={`text-muted-foreground ${align === "center" ? "max-w-2xl mx-auto" : "max-w-xl"}`}
          style={{ fontSize: "15px", lineHeight: "1.8" }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
