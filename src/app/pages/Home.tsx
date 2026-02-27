import { Link } from "react-router";
import { ArrowRight, Building2, Globe, Music, BookOpen, ChevronRight } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { divisions, IMAGES } from "../data/mock-data";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const divisionIcons: Record<string, React.ReactNode> = {
  "verified-property": <Building2 className="w-6 h-6" />,
  "vision-web-builders": <Globe className="w-6 h-6" />,
  "kreatives-hub": <Music className="w-6 h-6" />,
  "rules-podcast": <BookOpen className="w-6 h-6" />,
};

const stats = [
  { label: "Verticals", value: "3" },
  { label: "States Covered", value: "30+" },
  { label: "Documentation", value: "100%" },
  { label: "Direct Line", value: "24/7" },
];

export function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={IMAGES.heroSkyline}
            alt="Enterprise skyline"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/60 to-navy" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <p
            className="text-gold tracking-widest mb-6"
            style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.3em" }}
          >
            SLICE ENTERPRISES
          </p>
          <h1
            className="text-foreground mb-6 max-w-4xl mx-auto"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1.15 }}
          >
            Secure Your
            <br />
            <span className="text-gold">Territory.</span>
          </h1>
          <p
            className="text-muted-foreground max-w-2xl mx-auto mb-10"
            style={{ fontSize: "17px", lineHeight: "1.8" }}
          >
            Verified land banking across 30+ states. 100% Documentation Guarantee.
            An operator-led enterprise built for execution across property, media, and opportunity.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/verified-property"
              className="inline-flex items-center gap-2 bg-gold text-navy px-8 py-3 hover:bg-gold-light transition-colors"
              style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.05em" }}
            >
              Explore Assets
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/2347061455170?text=Hello%2C%20I%E2%80%99d%20like%20to%20speak%20directly%20regarding%20Slice%20Enterprises."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-gold/30 text-foreground px-8 py-3 hover:border-gold/60 transition-colors"
              style={{ fontSize: "14px", fontWeight: 500, letterSpacing: "0.05em" }}
            >
              Direct Line
            </a>
          </div>
        </div>

        {/* Bottom gradient line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </section>

      {/* Stats Bar */}
      <section className="bg-charcoal border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gold/10">
            {stats.map((stat) => (
              <div key={stat.label} className="py-8 md:py-10 text-center">
                <p className="text-gold mb-1" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700 }}>
                  {stat.value}
                </p>
                <p className="text-muted-foreground tracking-wider" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.1em" }}>
                  {stat.label.toUpperCase()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divisions Grid */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="DIVISIONS"
            title="Four Pillars of Enterprise"
            description="Each division operates with strategic autonomy while contributing to the unified enterprise ecosystem. Access any division directly."
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            {divisions.map((division) => (
              <Link
                key={division.id}
                to={division.path}
                className="group relative overflow-hidden bg-charcoal border border-gold/10 hover:border-gold/30 transition-all duration-300"
              >
                <div className="absolute inset-0">
                  <ImageWithFallback
                    src={division.image}
                    alt={division.name}
                    className="w-full h-full object-cover opacity-10 group-hover:opacity-15 transition-opacity duration-500 group-hover:scale-105"
                    style={{ transition: "opacity 0.5s, transform 8s" }}
                  />
                </div>
                <div className="relative p-8 md:p-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-3 ${division.color === "blue" ? "bg-tech-blue/10 text-tech-blue" : "bg-gold/10 text-gold"}`}>
                      {divisionIcons[division.id]}
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-gold transition-colors" />
                  </div>
                  <h3
                    className="text-foreground mb-2"
                    style={{ fontSize: "20px", fontWeight: 600 }}
                  >
                    {division.name}
                  </h3>
                  <p
                    className={`mb-4 ${division.color === "blue" ? "text-tech-blue" : "text-gold"}`}
                    style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.05em" }}
                  >
                    {division.tagline}
                  </p>
                  <p className="text-muted-foreground" style={{ fontSize: "14px", lineHeight: "1.7" }}>
                    {division.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Overview */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                label="THE ENTERPRISE"
                title="Operator-Led. Verification-First."
                description="Slice Enterprises is an operator-led studio built for execution. We verify, structure, and deliver across multiple verticals — property, media, and opportunity — using documentation-first workflows and accountable delivery."
                align="left"
              />
              <div className="mt-10 space-y-4">
                {[
                  "Documentation-first workflows",
                  "Verification-first operations",
                  "Structured delivery and execution",
                  "Multi-vertical scalable systems",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-gold shrink-0" />
                    <p className="text-muted-foreground" style={{ fontSize: "14px" }}>{item}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 mt-10 text-gold hover:text-gold-light transition-colors"
                style={{ fontSize: "14px", fontWeight: 500 }}
              >
                Learn More About the Enterprise
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={IMAGES.boardroom}
                  alt="Enterprise boardroom"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-l-2 border-b-2 border-gold/30" />
              <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-gold/30" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p
            className="text-gold tracking-widest mb-4"
            style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.2em" }}
          >
            PARTNERSHIPS
          </p>
          <h2
            className="text-foreground mb-6 max-w-2xl mx-auto"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 600, lineHeight: 1.3 }}
          >
            Strategic Collaborations &amp; Enterprise Partnerships
          </h2>
          <p
            className="text-muted-foreground max-w-xl mx-auto mb-10"
            style={{ fontSize: "15px", lineHeight: "1.8" }}
          >
            If you value verification, clarity, and delivery, we should talk.
          </p>
          <a
            href="https://wa.me/2347061455170?text=Hello%2C%20I%E2%80%99d%20like%20to%20discuss%20partnership%20opportunities%20with%20Slice%20Enterprises."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold text-navy px-8 py-3 hover:bg-gold-light transition-colors"
            style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.05em" }}
          >
            Partner With Us
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
