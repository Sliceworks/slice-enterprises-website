import { Link } from "react-router";
import {
  ArrowRight, Building2, Globe, Music, BookOpen,
  Target, Layers, TrendingUp, Shield,
} from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { IMAGES } from "../data/mock-data";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const milestones = [
  { year: "Foundation", description: "Slice Enterprises established as a structured multi-division holding company." },
  { year: "Real Estate", description: "Verified Property division launched with institutional-grade listing and transaction systems." },
  { year: "Digital", description: "Vision Web Builders deployed, providing enterprise software and infrastructure solutions." },
  { year: "Media", description: "The Kreative's Hub launched, consolidating creative services under one production umbrella." },
  { year: "Publishing", description: "The Rules Podcast launched as an intellectual publishing and discourse platform." },
  { year: "Expansion", description: "Continued scaling across all divisions with AI integration and international market entry planned." },
];

const divisions = [
  { name: "Verified Property", icon: <Building2 className="w-5 h-5" />, description: "Real estate acquisition, investment, and transaction management.", color: "gold" },
  { name: "Vision Web Builders", icon: <Globe className="w-5 h-5" />, description: "Enterprise digital infrastructure, software, and automation.", color: "blue" },
  { name: "The Kreative's Hub", icon: <Music className="w-5 h-5" />, description: "Media production, artist development, and creative services.", color: "gold" },
  { name: "The Rules Podcast", icon: <BookOpen className="w-5 h-5" />, description: "Intellectual publishing, strategic discourse, and content.", color: "gold" },
];

const values = [
  { icon: <Target className="w-6 h-6" />, title: "Strategic Precision", description: "Every decision is made with long-term structural impact in mind. We don't chase trends — we build systems." },
  { icon: <Layers className="w-6 h-6" />, title: "Modular Architecture", description: "Our enterprise is designed for expansion. Each division operates independently while contributing to the whole." },
  { icon: <TrendingUp className="w-6 h-6" />, title: "Compounding Growth", description: "We invest in infrastructure that compounds. Assets that appreciate, systems that scale, and relationships that deepen." },
  { icon: <Shield className="w-6 h-6" />, title: "Institutional Integrity", description: "Trust is engineered through transparency, consistency, and operational excellence across every division." },
];

export function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={IMAGES.boardroom}
            alt="About Slice Enterprises"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/70 to-navy" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p
            className="text-gold tracking-widest mb-4"
            style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.3em" }}
          >
            ABOUT THE ENTERPRISE
          </p>
          <h1
            className="text-foreground max-w-3xl"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.2 }}
          >
            Structured for Scale.
            <span className="text-gold"> Built for Legacy.</span>
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl" style={{ fontSize: "16px", lineHeight: "1.8" }}>
            Slice Enterprises is a multi-division holding company engineered for long-term institutional impact
            across real estate, technology, media, and publishing.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[3/4] max-w-md overflow-hidden">
                <ImageWithFallback
                  src={IMAGES.executive}
                  alt="Founder"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-gold/30" />
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-gold/30" />
            </div>
            <div>
              <p
                className="text-gold tracking-widest mb-4"
                style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.2em" }}
              >
                LEADERSHIP
              </p>
              <h2
                className="text-foreground mb-4"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 600, lineHeight: 1.2 }}
              >
                Founder & Chief Executive
              </h2>
              <div className="w-12 h-0.5 bg-gold mb-6" />
              <div className="space-y-4 text-muted-foreground" style={{ fontSize: "15px", lineHeight: "1.8" }}>
                <p>
                  Slice Enterprises was founded with a singular vision: to build an enterprise ecosystem
                  where multiple industries operate under unified strategic governance, shared infrastructure,
                  and compounding institutional value.
                </p>
                <p>
                  The founder's approach rejects short-term opportunism in favor of structural engineering —
                  building divisions that function as load-bearing pillars in a larger architectural system.
                  Each division was conceived not as a standalone venture, but as a strategic node in an
                  expanding enterprise network.
                </p>
                <p>
                  The long-term vision extends beyond current operations into international expansion,
                  AI-integrated systems, institutional partnerships, and generational wealth architecture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="PRINCIPLES"
            title="Core Values & Mission"
            description="Our operational philosophy is built on four foundational principles that guide every division, decision, and deployment."
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value) => (
              <div key={value.title} className="bg-navy border border-gold/10 p-8">
                <div className="p-3 bg-gold/10 text-gold w-fit mb-6">
                  {value.icon}
                </div>
                <h3 className="text-foreground mb-3" style={{ fontSize: "17px", fontWeight: 600 }}>
                  {value.title}
                </h3>
                <p className="text-muted-foreground" style={{ fontSize: "14px", lineHeight: "1.7" }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Structure */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="STRUCTURE"
            title="Enterprise Architecture"
            description="Four operational divisions, each serving a distinct market while sharing centralized infrastructure, brand equity, and strategic direction."
          />

          <div className="mt-16 space-y-4">
            {divisions.map((div) => (
              <div key={div.name} className="flex items-center gap-6 bg-charcoal border border-gold/10 p-6 md:p-8">
                <div className={`p-3 ${div.color === "blue" ? "bg-tech-blue/10 text-tech-blue" : "bg-gold/10 text-gold"} shrink-0`}>
                  {div.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-foreground" style={{ fontSize: "16px", fontWeight: 600 }}>
                    {div.name}
                  </h3>
                  <p className="text-muted-foreground mt-1" style={{ fontSize: "14px" }}>
                    {div.description}
                  </p>
                </div>
                <div className={`w-2 h-2 shrink-0 ${div.color === "blue" ? "bg-tech-blue" : "bg-gold"}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="TRAJECTORY"
            title="Expansion Roadmap"
            description="A structured timeline of enterprise development, from foundation through current operations to planned expansion."
          />

          <div className="mt-16 relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gold/20 -translate-x-1/2" />

            <div className="space-y-8">
              {milestones.map((milestone, idx) => (
                <div
                  key={milestone.year}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-gold -translate-x-1/2 mt-1.5 z-10" />

                  {/* Content */}
                  <div className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${idx % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8"}`}>
                    <p className="text-gold mb-2" style={{ fontSize: "14px", fontWeight: 600 }}>
                      {milestone.year}
                    </p>
                    <p className="text-muted-foreground" style={{ fontSize: "14px", lineHeight: "1.7" }}>
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-foreground mb-6"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 600, lineHeight: 1.3 }}
          >
            Ready to Engage?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10" style={{ fontSize: "15px", lineHeight: "1.8" }}>
            Whether you're seeking services, exploring partnerships, or investigating investment opportunities —
            connect with the enterprise.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-gold text-navy px-8 py-3 hover:bg-gold-light transition-colors"
            style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.05em" }}
          >
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
