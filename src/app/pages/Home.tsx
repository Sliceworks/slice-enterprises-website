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
        title="Enterprise Holding Company Nigeria | Land Investment, Web Development & Media – Slice Enterprises"
        description="Slice Enterprises is a Nigerian enterprise holding company offering verified land investment in Nigeria, professional web development for businesses, media production, and podcast publishing. Founded by Onovo Michael."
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
              "@id": "https://sliceincorporated.site/#onovo-michael",
              "name": "Onovo Michael"
            },
            "description": "A Nigerian enterprise holding company operating across verified land investment, enterprise web development, professional music and media production, and strategic business publishing.",
            "hasPart": [
              { "@type": "Organization", "name": "Verified Property", "description": "Verified land investment company in Nigeria offering structured land acquisition and real estate investment.", "url": "https://sliceincorporated.site/verified-property" },
              { "@type": "Organization", "name": "Vision Web Builders", "description": "Enterprise web development company in Nigeria building professional websites and digital systems for businesses.", "url": "https://sliceincorporated.site/vision-web-builders" },
              { "@type": "Organization", "name": "The Kreative's Hub", "description": "Professional music production studio and media production company in Nigeria.", "url": "https://sliceincorporated.site/kreatives-hub" },
              { "@type": "Organization", "name": "The Rules Podcast", "description": "Business and enterprise leadership podcast by Slice Enterprises.", "url": "https://sliceincorporated.site/rules-podcast" }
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
                  "text": "Slice Enterprises is a Nigerian enterprise holding company founded by Onovo Michael. It operates four divisions: Verified Property (land investment in Nigeria), Vision Web Builders (web development for businesses in Nigeria), The Kreative's Hub (music and media production), and The Rules Podcast (business leadership content)."
                }
              },
              {
                "@type": "Question",
                "name": "How do I buy verified land in Nigeria?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Through Verified Property — the land investment division of Slice Enterprises — you can browse verified land listings, review property documentation, and submit an investment inquiry. All properties are vetted for title integrity and legal compliance before listing. Visit https://sliceincorporated.site/verified-property to see available plots."
                }
              },
              {
                "@type": "Question",
                "name": "Does Slice Enterprises build websites for small businesses in Nigeria?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Vision Web Builders, the web development division of Slice Enterprises, builds professional websites, web applications, school management systems, and custom business software for companies across Nigeria and internationally. Projects start from $5,000. Visit https://sliceincorporated.site/vision-web-builders to request a quote."
                }
              },
              {
                "@type": "Question",
                "name": "Is land investment in Nigeria safe?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Through Verified Property (Slice Enterprises), land investments are protected through institutional-grade vetting. Each property undergoes title verification and legal compliance review before it is listed. This reduces the risk of fraud or disputes common in the Nigerian real estate market."
                }
              },
              {
                "@type": "Question",
                "name": "What web development services are available for startups in Nigeria?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Vision Web Builders provides websites, web apps, e-commerce platforms, school systems, automation software, and custom enterprise solutions for startups in Nigeria. They offer project-based pricing and work with businesses ranging from early-stage startups to established corporations."
                }
              },
              {
                "@type": "Question",
                "name": "What music and media production services are available in Nigeria?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "The Kreative's Hub offers professional music recording, mixing, mastering, audio engineering, podcast production, brand video production, photography, and creative strategy for artists and commercial brands in Nigeria. They also run the Young Dreamers program — a free mentorship initiative for emerging young creatives."
                }
              },
              {
                "@type": "Question",
                "name": "Who founded Slice Enterprises?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Slice Enterprises was founded by Onovo Michael, an entrepreneur and enterprise architect based in Enugu, Nigeria. The company operates across real estate, technology, media, and publishing under centralized governance."
                }
              },
              {
                "@type": "Question",
                "name": "How can I contact Slice Enterprises?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "You can contact Slice Enterprises via the website contact page at https://sliceincorporated.site/contact, by email at Sliceenterprises24@gmail.com, or by phone at +234-706-145-5170. The office is located at Polystar Mall, Enugu, Nigeria."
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
          {/* Glassmorphism ambient orbs — LARGE and vibrant */}
          <div className="glass-glow bg-gold animate-pulse" style={{ top: '10%', left: '10%', width: '500px', height: '500px', opacity: 0.18, filter: 'blur(100px)' }} />
          <div className="glass-glow bg-tech-blue" style={{ top: '50%', right: '5%', width: '450px', height: '450px', opacity: 0.14, filter: 'blur(120px)', animation: 'kinetic-float 8s ease-in-out infinite' }} />
          <div className="glass-glow bg-gold-light" style={{ bottom: '5%', left: '35%', width: '350px', height: '350px', opacity: 0.10, filter: 'blur(90px)', animation: 'kinetic-float 10s ease-in-out infinite reverse' }} />
          <div className="glass-glow" style={{ top: '30%', left: '50%', width: '200px', height: '200px', opacity: 0.08, filter: 'blur(60px)', background: 'linear-gradient(135deg, var(--color-gold), var(--color-tech-blue))', animation: 'kinetic-scale-breathe 6s ease-in-out infinite' }} />
        </div>

        <div className={`hero-system__content relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center${heroReady ? " is-ready" : ""}`}>
          <div className="glass-panel rounded-3xl px-8 py-16 md:px-16 md:py-20 mx-auto max-w-4xl" style={{ boxShadow: '0 24px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 60px rgba(198,167,94,0.06)' }}>
          <div
            className="hero-system__eyebrow brand-wordmark mb-6 flex items-center justify-center min-h-[22px]"
            style={{ fontSize: "14.5px", letterSpacing: "0.3em" }}
          >
            <WordMorphText 
              words={["SLICE ENTERPRISES", "SLICE INCORPORATED", "SLICE WORKS", "ONOVO MICHAEL"]} 
              intervalDelay={2400} 
            />
          </div>
          <h1
            className="hero-headline text-foreground mb-6 max-w-4xl mx-auto"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1.15 }}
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
          </h1>
          <div
            className="hero-system__description text-muted-foreground max-w-2xl mx-auto mb-10"
            style={{ fontSize: "17px", lineHeight: "1.8" }}
          >
            <MagneticText
              text="Nigeria's enterprise holding company for verified land investment, professional web development, and media production. Four divisions. One governance structure. Real results."
              disableMagnetic={true}
            />
          </div>
          <div className="hero-system__actions flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/verified-property"
              className="engineered-button engineered-button--primary inline-flex items-center gap-2 bg-gold text-navy-brand px-8 py-3 hover:bg-gold-light transition-colors"
              style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.05em" }}
            >
              Browse Verified Land
              <ArrowRight className="motion-arrow w-4 h-4" />
            </Link>
            <Link
              to="/vision-web-builders"
              className="engineered-button engineered-button--secondary inline-flex items-center gap-2 border border-gold/30 text-foreground px-8 py-3 hover:border-gold/60 transition-colors"
              style={{ fontSize: "14px", fontWeight: 500, letterSpacing: "0.05em" }}
            >
              Get a Website Quote
            </Link>
          </div>
          </div>
        </div>

        {/* Bottom gradient line */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" style={{ filter: 'blur(0.5px)' }} />
      </section>

      {/* Stats Bar */}
      <section className="relative py-8 bg-transparent">
        {/* Background orbs for stats section */}
        <div className="glass-glow bg-gold" style={{ top: '-50%', left: '20%', width: '300px', height: '300px', opacity: 0.06, filter: 'blur(80px)' }} />
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 80} className="text-center">
                <div className="glass-panel rounded-2xl px-4 py-8 md:py-10" style={{ boxShadow: '0 12px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)' }}>
                  <p className="text-gold mb-2" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground tracking-wider" style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.15em" }}>
                    {stat.label.toUpperCase()}
                  </p>
                </div>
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
                className="group division-card glass-panel relative overflow-hidden rounded-2xl"
                style={{ boxShadow: '0 16px 48px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)' }}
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
      <section className="py-20 md:py-28 relative overflow-hidden">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div className="glass-glow bg-tech-blue" style={{ top: '-10%', right: '-5%', width: '500px', height: '500px', opacity: 0.08, filter: 'blur(120px)', animation: 'kinetic-float 12s ease-in-out infinite' }} />
              <div className="glass-glow bg-gold" style={{ bottom: '-20%', left: '-10%', width: '400px', height: '400px', opacity: 0.06, filter: 'blur(100px)' }} />
              <SectionHeading
                label="THE ENTERPRISE"
                title="Modular Operational Architecture"
                description="A multi-division enterprise ecosystem operating across real estate investment, media production, creative services, and digital infrastructure — engineered under one centralized governance framework."
                align="left"
              />
              <div className="glass-panel rounded-2xl p-8 mt-10 space-y-4" style={{ boxShadow: '0 16px 48px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)' }}>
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
              <div className="glass-panel rounded-2xl p-2 md:p-3" style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)' }}>
                <div className="aspect-[4/3] overflow-hidden rounded-xl">
                  <ImageWithFallback
                    src="/enterprise-overview.png"
                    alt="Slice Enterprises integrated operational architecture and cross-division governance framework"
                    className="w-full h-full object-cover opacity-85"
                  />
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-l-2 border-b-2 border-gold/30" />
              <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-gold/30" />
            </Reveal>
          </div>
        </Reveal>
      </section>

      {/* Enterprise FAQ (AI SEO Optimized) */}
      <section className="py-20 md:py-28 bg-navy/50 relative overflow-hidden">
        <div className="glass-glow bg-gold" style={{ top: '10%', right: '5%', width: '350px', height: '350px', opacity: 0.06, filter: 'blur(100px)' }} />
        <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="FREQUENTLY ASKED"
            title="Common Questions"
            description="Direct answers about our services, divisions, and how we work — so you can make informed decisions fast."
            align="center"
          />
          <div className="mt-12 space-y-4">
            {[
              {
                q: "What is Slice Enterprises?",
                a: "Slice Enterprises is a Nigerian enterprise holding company founded by Onovo Michael. It operates four divisions: Verified Property (verified land investment in Nigeria), Vision Web Builders (web development for businesses), The Kreative's Hub (music and media production), and The Rules Podcast (business leadership content)."
              },
              {
                q: "How do I buy verified land in Nigeria?",
                a: "Visit the Verified Property page to browse available land and real estate listings. Every property listed has been vetted for title integrity and legal compliance. You can submit an investment inquiry directly from any listing page."
              },
              {
                q: "How much does it cost to build a business website in Nigeria?",
                a: "Vision Web Builders builds professional websites and web applications for businesses. Project pricing ranges from $5,000 for standard business websites to $150,000+ for complex enterprise systems. Request a free quote on the Vision Web Builders page."
              },
              {
                q: "How long does it take to build a website?",
                a: "Timelines vary by project scope. Standard business websites typically take 1–3 months. Custom web applications, school systems, or enterprise platforms may take 3–12 months. All timelines are confirmed after an initial consultation."
              },
              {
                q: "Is it safe to invest in land in Nigeria through Slice Enterprises?",
                a: "Verified Property (a Slice Enterprises division) uses institutional-grade vetting for every listing. This includes title verification, legal compliance review, and documentation audit. This significantly reduces the fraud risk common in unstructured Nigerian real estate transactions."
              },
              {
                q: "What media production services does The Kreative's Hub offer?",
                a: "The Kreative's Hub offers music recording, mixing, mastering, audio engineering, podcast production, brand video production, photography, and creative strategy for artists and commercial brands in Nigeria. There is also a free Young Dreamers mentorship program for emerging creatives."
              }
            ].map((faq, i) => (
              <Reveal key={i} delay={i * 100} className="glass-panel rounded-2xl p-8" style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.08)' }}>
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
          <div className="glass-panel rounded-3xl px-8 py-14 md:px-16 md:py-20 relative overflow-hidden" style={{ boxShadow: '0 32px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.12), 0 0 80px rgba(198,167,94,0.05)' }}>
            <div className="glass-glow bg-gold" style={{ top: '-30%', right: '-10%', width: '300px', height: '300px', opacity: 0.10, filter: 'blur(80px)' }} />
            <div className="glass-glow bg-tech-blue" style={{ bottom: '-30%', left: '-10%', width: '250px', height: '250px', opacity: 0.08, filter: 'blur(80px)' }} />
            <p
              className="text-gold tracking-widest mb-4"
            style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.2em" }}
          >
            READY TO START?
          </p>
          <h2
            className="text-foreground mb-6 max-w-2xl mx-auto"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 600, lineHeight: 1.3 }}
          >
            Buy Land. Build Your Website. Produce Your Brand. Start Today.
          </h2>
          <p
            className="text-muted-foreground max-w-xl mx-auto mb-10"
            style={{ fontSize: "15px", lineHeight: "1.8" }}
          >
            Whether you're investing in land in Nigeria, building a professional website for your business, or producing brand content — Slice Enterprises has the division for you. Contact us to get started.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="engineered-button engineered-button--primary inline-flex items-center gap-2 bg-gold text-navy-brand px-8 py-3 hover:bg-gold-light transition-colors"
              style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.05em", boxShadow: '0 0 30px rgba(198,167,94,0.3)' }}
            >
              Contact Us Now
              <ArrowRight className="motion-arrow w-4 h-4" />
            </Link>
            <Link
              to="/about"
              className="engineered-button engineered-button--secondary inline-flex items-center gap-2 border border-gold/30 text-foreground px-8 py-3 hover:border-gold/60 transition-colors"
              style={{ fontSize: "14px", fontWeight: 500, letterSpacing: "0.05em" }}
            >
              Learn About the Enterprise
            </Link>
          </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
