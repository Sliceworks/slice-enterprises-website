import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Building2, Globe, Music, BookOpen, ChevronRight } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { SEO } from "../components/SEO";
import { divisions } from "../data/mock-data";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Reveal } from "../components/Reveal";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { MagneticText } from "../components/MagneticText";
import { WordMorphText } from "../components/WordMorphText";

const divisionIcons: Record<string, React.ReactNode> = {
  "verified-property": <Building2 className="w-6 h-6" />,
  "vision-web-builders": <Globe className="w-6 h-6" />,
  "kreatives-hub": <Music className="w-6 h-6" />,
  "rules-podcast": <BookOpen className="w-6 h-6" />,
};

const stats = [
  { label: "Divisions", value: "4" },
  { label: "Active Projects", value: "47" },
  { label: "Properties Listed", value: "120+" },
  { label: "Enterprise Clients", value: "36" },
];

const headlineText = "Structured Enterprise.";

export function Home() {
  const prefersReducedMotion = useReducedMotion();
  const [heroReady, setHeroReady] = useState(false);
  const headlineCharacters = useMemo(() => headlineText.split(""), []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setHeroReady(true);
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      setHeroReady(true);
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [prefersReducedMotion]);

  return (
    <div>
      <SEO
        title="Slice Enterprises: Access, Legacy and Freedom"
        description="Slice Enterprises is an infrastructure-focused enterprise holding company founded by Onovo Michael, operating across structured land investment, web development, music production, and business publishing."
        canonical="/"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://sliceincorporated.site/#organization",
            "name": "Slice Enterprises",
            "url": "https://sliceincorporated.site",
            "logo": "https://sliceincorporated.site/logo.png",
            "founder": {
              "@type": "Person",
              "name": "Onovo Michael"
            },
            "description": "An infrastructure-focused enterprise holding company building scalable digital systems, structuring real estate assets, and operating professional media platforms.",
            "hasPart": [
              { "@type": "Organization", "name": "Verified Property", "url": "https://sliceincorporated.site/verified-property" },
              { "@type": "Organization", "name": "Vision Web Builders", "url": "https://sliceincorporated.site/vision-web-builders" },
              { "@type": "Organization", "name": "The Kreative's Hub", "url": "https://sliceincorporated.site/kreatives-hub" },
              { "@type": "Organization", "name": "The Rules Podcast", "url": "https://sliceincorporated.site/rules-podcast" }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What is Slice Enterprises?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Slice Enterprises is an infrastructure-focused holding company that builds scalable digital systems, structures real estate assets, and operates professional media platforms under centralized governance."
                }
              },
              {
                "@type": "Question",
                "name": "What divisions operate under Slice Enterprises?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "We operate four core divisions: Verified Property, Vision Web Builders, The Kreative's Hub, and The Rules Podcast."
                }
              }
            ]
          }
        ]}
      />

      {/* Hero Section */}
      <section className="hero-system relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="hero-system__bg-wrap">
            <ImageWithFallback
              priority={true}
              src="/hero-bg.png"
              alt="Slice Enterprises — structured enterprise holding company and multi-division infrastructure group"
              className="hero-system__bg w-full h-full object-cover opacity-25"
            />
          </div>
          <div className={`hero-system__grid${heroReady ? " is-ready" : ""}`} />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/60 to-navy" />
        </div>

        <div className={`hero-system__content relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center${heroReady ? " is-ready" : ""}`}>
          <div
            className="hero-system__eyebrow brand-wordmark mb-6 flex items-center justify-center min-h-[22px]"
            style={{ fontSize: "14.5px", letterSpacing: "0.3em" }}
          >
            <WordMorphText 
              words={["SLICE ENTERPRISES", "SLICE INCORPORATED", "SLICE WORKS", "ONOVO MICHAEL"]} 
              intervalDelay={2400} 
            />
          </div>
          <h1 className="sr-only">Slice Enterprises. Structured Enterprise founded by Onovo Michael. Engineered Scale.</h1>
          <h2
            className="hero-headline text-foreground mb-6 max-w-4xl mx-auto"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1.15 }}
            aria-hidden="true"
          >
            <span className="hero-headline__line hero-headline__line--primary">
              {headlineCharacters.map((character, index) => (
                <span
                  key={`${character}-${index}`}
                  className={`hero-headline__char${heroReady ? " is-ready" : ""}${character === " " ? " is-space" : ""}`}
                  style={{ animationDelay: `${index * 0.032}s` }}
                >
                  {character === " " ? "\u00A0" : character}
                </span>
              ))}
            </span>
            <br />
            <span className={`hero-headline__line hero-headline__line--accent${heroReady ? " is-ready" : ""}`}>
              <span className="text-gold">Engineered Scale.</span>
            </span>
          </h2>
          <div
            className="hero-system__description text-muted-foreground max-w-2xl mx-auto mb-10"
            style={{ fontSize: "17px", lineHeight: "1.8" }}
          >
            <MagneticText
              text="An infrastructure-focused enterprise holding company building scalable digital systems, structuring real estate assets, and operating professional media platforms under centralized governance."
              disableMagnetic={true}
            />
          </div>
          <div className="hero-system__actions flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/about"
              className="engineered-button engineered-button--primary inline-flex items-center gap-2 bg-gold text-navy-brand px-8 py-3 hover:bg-gold-light transition-colors"
              style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.05em" }}
            >
              You're Welcome
              <ArrowRight className="motion-arrow w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="engineered-button engineered-button--secondary inline-flex items-center gap-2 border border-gold/30 text-foreground px-8 py-3 hover:border-gold/60 transition-colors"
              style={{ fontSize: "14px", fontWeight: 500, letterSpacing: "0.05em" }}
            >
              Strategic Partnerships
            </Link>
          </div>
        </div>

        {/* Bottom gradient line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </section>

      {/* Stats Bar */}
      <section className="bg-charcoal border-y border-gold/10">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gold/10">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 80} className="py-8 md:py-10 text-center">
                <p className="text-gold mb-1" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700 }}>
                  {stat.value}
                </p>
                <p className="text-muted-foreground tracking-wider" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.1em" }}>
                  {stat.label.toUpperCase()}
                </p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Divisions Grid */}
      <section className="py-20 md:py-28">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="DIVISIONS"
            title="Multi-Division Infrastructure"
            description="Four operating divisions structured to build, transact, produce, and publish — each engineered for performance, institutional governance, and long-term scalability."
          />

          <div className="relative mt-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {divisions.map((division, index) => (
              <Reveal key={division.id} delay={index * 120}>
                <Link
                to={division.path}
                className="group division-card relative overflow-hidden bg-charcoal border border-gold/10 hover:border-gold/30 transition-all duration-300"
              >
                <div className="absolute inset-0">
                  <ImageWithFallback
                    src={division.image}
                    alt={division.name}
                    className="division-card__bg w-full h-full object-cover opacity-10 group-hover:opacity-15 transition-opacity duration-500 group-hover:scale-105"
                    style={{ transition: "opacity 0.5s, transform 8s" }}
                  />
                </div>
                <div className="relative p-8 md:p-10">
                  <div className="division-card__line mb-6" />
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-3 ${division.color === "blue" ? "bg-tech-blue/10 text-tech-blue" : "bg-gold/10 text-gold"}`}>
                      {divisionIcons[division.id]}
                    </div>
                    <ChevronRight className="division-card__arrow w-5 h-5 text-muted-foreground group-hover:text-gold transition-colors" />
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
              </Reveal>
            ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Enterprise Overview */}
      <section className="py-20 md:py-28 bg-charcoal">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <SectionHeading
                label="THE ENTERPRISE"
                title="Modular Operational Architecture"
                description="A multi-division enterprise ecosystem operating across real estate investment, media production, creative services, and digital infrastructure — engineered under one centralized governance framework."
                align="left"
              />
              <div className="mt-10 space-y-4">
                {[
                  "Structured enterprise ecosystem",
                  "Centralized operational governance",
                  "Scalable business infrastructure",
                  "Cross-division integration framework",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-gold shrink-0" />
                    <p className="text-muted-foreground" style={{ fontSize: "14px" }}>{item}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="engineered-text-link inline-flex items-center gap-2 mt-10 text-gold hover:text-gold-light transition-colors"
                style={{ fontSize: "14px", fontWeight: 500 }}
              >
                Learn More About the Enterprise
                <ArrowRight className="motion-arrow w-4 h-4" />
              </Link>
            </Reveal>
            <Reveal className="relative" delay={120}>
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src="/enterprise-overview.png"
                  alt="Slice Enterprises integrated operational architecture and cross-division governance framework"
                  className="w-full h-full object-cover opacity-85"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-l-2 border-b-2 border-gold/30" />
              <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-gold/30" />
            </Reveal>
          </div>
        </Reveal>
      </section>

      {/* Enterprise FAQ (AI SEO Optimized) */}
      <section className="py-20 md:py-28 bg-navy/50">
        <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="INTEL"
            title="Enterprise FAQ"
            description="Concise synthesis of our operational framework, governance, and multi-division capabilities."
            align="center"
          />
          <div className="mt-12 space-y-8">
            {[
              {
                q: "What is Slice Enterprises?",
                a: "Slice Enterprises is a multi-division holding company founded by Onovo Michael. The enterprise operates across real estate (Verified Property), technology (Vision Web Builders), and media (The Kreative's Hub, The Rules Podcast), providing structured infrastructure and digital systems for corporate and institutional growth."
              },
              {
                q: "What services does Vision Web Builders provide?",
                a: "Vision Web Builders provides enterprise-level web development, focusing on scalable digital infrastructure, custom business automation frameworks, and robust web applications designed for high-performance operational environments."
              },
              {
                q: "How does Slice Enterprises approach land investment?",
                a: "Through its Verified Property division, Slice Enterprises structures land investment opportunities with a focus on institutional-grade vetting, security, and long-term asset scalability."
              }
            ].map((faq, i) => (
              <Reveal key={i} delay={i * 100} className="border-b border-gold/10 pb-8 last:border-0">
                <h3 className="text-gold mb-3" style={{ fontSize: "17px", fontWeight: 600 }}>{faq.q}</h3>
                <p className="text-muted-foreground" style={{ fontSize: "14px", lineHeight: "1.7" }}>{faq.a}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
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
            Strategic Collaborations. Institutional Alliances. Development Partnerships.
          </h2>
          <p
            className="text-muted-foreground max-w-xl mx-auto mb-10"
            style={{ fontSize: "15px", lineHeight: "1.8" }}
          >
            Slice Enterprises partners with organizations, developers, and institutional investors aligned with our standards for operational governance, integrity, and scalable infrastructure growth.
          </p>
          <Link
            to="/contact"
            className="engineered-button engineered-button--primary inline-flex items-center gap-2 bg-gold text-navy-brand px-8 py-3 hover:bg-gold-light transition-colors"
            style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.05em" }}
          >
            Submit a Proposal
            <ArrowRight className="motion-arrow w-4 h-4" />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
