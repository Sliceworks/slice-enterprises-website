import { Link } from "react-router";
import {
  ArrowRight, Building2, Globe, Music, BookOpen,
  Target, Layers, TrendingUp, Shield,
} from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { SEO } from "../components/SEO";
import { IMAGES } from "../data/mock-data";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Reveal } from "../components/Reveal";
import { MagneticGlowButton } from "../components/MagneticGlowButton";

const milestones = [
  { year: "Foundation", description: "Slice Enterprises established by Onovo Michael as a structured enterprise holding company." },
  { year: "Real Estate", description: "Verified Property division launched as a land acquisition investment firm with off-market property deal systems." },
  { year: "Digital", description: "Vision Web Builders deployed as an enterprise web development company delivering custom web systems and backend automation." },
  { year: "Media", description: "The Kreative's Hub launched as a professional music production studio and commercial media production company." },
  { year: "Publishing", description: "The Rules Podcast launched as a strategic business podcast for founders and enterprise leaders." },
  { year: "Expansion", description: "Continued scaling across all divisions with AI-integrated digital infrastructure and international market entry planned." },
];

const divisions = [
  { name: "Verified Property", icon: <Building2 className="w-5 h-5" />, description: "Structured land acquisition investment company offering off-market land deals and property investment partnerships.", color: "gold", path: "/verified-property" },
  { name: "Vision Web Builders", icon: <Globe className="w-5 h-5" />, description: "Enterprise web development company delivering custom web systems for companies and backend automation for business.", color: "blue", path: "/vision-web-builders" },
  { name: "The Kreative's Hub", icon: <Music className="w-5 h-5" />, description: "Professional music production studio and commercial media production company for brands and artists.", color: "gold", path: "/kreatives-hub" },
  { name: "The Rules Podcast", icon: <BookOpen className="w-5 h-5" />, description: "Strategic business podcast for founders and enterprise leaders exploring entrepreneurship strategy and governance.", color: "gold", path: "/rules-podcast" },
];

const values = [
  { icon: <Target className="w-6 h-6" />, title: "Strategic Precision", description: "Decisions are evaluated through long-term structural impact. Every deployment strengthens the broader enterprise framework." },
  { icon: <Layers className="w-6 h-6" />, title: "Modular Architecture", description: "Each division operates as an independent unit within a unified system, designed for expansion without fragmentation." },
  { icon: <TrendingUp className="w-6 h-6" />, title: "Compounding Growth", description: "We prioritize assets, infrastructure, and relationships that appreciate, scale, and generate cumulative institutional value." },
  { icon: <Shield className="w-6 h-6" />, title: "Institutional Integrity", description: "Trust is built through transparency, disciplined execution, and consistent standards across all divisions." },
];

export function About() {
  return (
    <div>
      <SEO
        title="Onovo Michael — Founder & CEO of Slice Enterprises | About"
        description="Onovo Michael is the Founder and CEO of Slice Enterprises, a Nigerian enterprise holding company operating across verified land investment, professional web development, music and media production, and business publishing. Learn about Onovo Michael and the enterprise he built."
        canonical="/about"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": "https://sliceincorporated.site/#founder",
            "name": "Onovo Michael",
            "givenName": "Michael",
            "familyName": "Onovo",
            "jobTitle": "Founder & Chief Executive Officer",
            "url": "https://sliceincorporated.site/about",
            "image": "https://sliceincorporated.site/founder.png",
            "description": "Onovo Michael is the Founder and Chief Executive Officer of Slice Enterprises, a Nigerian multi-division enterprise holding company. He leads operations across structured land investment (Verified Property), enterprise web development (Vision Web Builders), professional music and media production (The Kreative's Hub), and strategic business publishing (The Rules Podcast).",
            "nationality": "Nigerian",
            "worksFor": {
              "@id": "https://sliceincorporated.site/#organization"
            },
            "founder": {
              "@id": "https://sliceincorporated.site/#organization"
            },
            "knowsAbout": [
              "Enterprise holding company management",
              "Land investment Nigeria",
              "Real estate acquisition Nigeria",
              "Enterprise web development",
              "Business automation systems",
              "Music production Nigeria",
              "Media production Nigeria",
              "Strategic business publishing",
              "Multi-division enterprise governance"
            ],
            "sameAs": [
              "https://www.linkedin.com/in/slice-enterprisesprofile/",
              "https://www.facebook.com/share/19EBTiFys4/",
              "https://www.instagram.com/thekreative._/",
              "https://x.com/Preacher__Mike",
              "https://sliceincorporated.site/about"
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "name": "Onovo Michael — Founder & CEO of Slice Enterprises",
            "url": "https://sliceincorporated.site/about",
            "isPartOf": {
              "@id": "https://sliceincorporated.site/#website"
            },
            "about": {
              "@id": "https://sliceincorporated.site/#founder"
            },
            "description": "The official About page for Onovo Michael, Founder and CEO of Slice Enterprises.",
            "mainEntity": {
              "@id": "https://sliceincorporated.site/#founder"
            }
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://sliceincorporated.site/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "About Onovo Michael",
                "item": "https://sliceincorporated.site/about"
              }
            ]
          }
        ]}
      />

      {/* Hero */}
      <section className="relative pt-20 md:pt-28 pb-10 md:pb-14 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={IMAGES.boardroom}
            alt="Slice Enterprises multi-division enterprise headquarters and governance center"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/70 to-navy" />
        </div>
        <Reveal className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" delay={60}>
          <p
            className="text-gold tracking-widest mb-4"
            style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.3em" }}
          >
            FOUNDER & CEO — SLICE ENTERPRISES
          </p>
          <h1
            className="text-foreground max-w-3xl"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.2 }}
          >
            Onovo Michael
            <span className="text-gold"> — Building a Unified Enterprise.</span>
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl" style={{ fontSize: "16px", lineHeight: "1.8" }}>
            Onovo Michael is the Founder and CEO of Slice Enterprises — a Nigerian enterprise holding company operating across verified land investment, professional web development, music and media production, and strategic business publishing.
          </p>
        </Reveal>
      </section>

      {/* Founder Section */}
      <section className="pt-10 md:pt-14 pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal className="relative" delay={40}>
              <div className="aspect-[3/4] max-w-md overflow-hidden">
                <ImageWithFallback
                  src="/founder.png"
                  alt="Onovo Michael — Founder and Chief Executive of Slice Enterprises"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-gold/30" />
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-gold/30" />
            </Reveal>
            <Reveal delay={140}>
              <p
                className="text-gold tracking-widest mb-4"
                style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.2em" }}
              >
                FOUNDER & CEO
              </p>
              <h2
                className="text-foreground mb-4"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 600, lineHeight: 1.2 }}
              >
                Onovo Michael
              </h2>
              <div className="w-12 h-0.5 bg-gold mb-6" />
              <div className="space-y-4 text-muted-foreground" style={{ fontSize: "15px", lineHeight: "1.8" }}>
                <p>
                  Onovo Michael is a Nigerian entrepreneur and the Founder and CEO of Slice Enterprises. He built Slice Enterprises as a unified holding company where land acquisition, web development, media production, and strategic publishing operate under centralized governance, shared infrastructure, and compounding institutional value.
                </p>
                <p>
                  Onovo Michael's approach prioritizes structural design over short-term execution — building each division as a load-bearing component within a larger operational architecture. Under his leadership, Slice Enterprises has grown into a multi-division enterprise group serving clients across Nigeria and internationally.
                </p>
                <p>
                  His long-term vision includes international expansion, AI-integrated digital infrastructure, institutional investment partnerships, and multi-generational real estate asset development across Nigeria.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="PRINCIPLES"
              title="Core Values & Mission"
              description="Our operational philosophy is guided by four structural principles that inform governance, expansion, and long-term enterprise design."
            />
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 120}>
                <div className="division-card bg-navy border border-gold/10 p-8">
                <div className="division-card__line mb-6" />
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Structure */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="STRUCTURE"
              title="Enterprise Architecture"
              description="Four operational divisions — land investment, web development, music production, and business publishing — each serving a defined sector under centralized governance and unified strategic direction."
            />
          </Reveal>

          <div className="mt-16 space-y-4">
            {divisions.map((div, index) => (
              <Reveal key={div.name} delay={index * 120}>
                <div className="division-card flex items-center gap-6 bg-charcoal border border-gold/10 p-6 md:p-8 group group-hover:border-gold/30 transition-all duration-300">
                <Link
                  to={div.path}
                  className={`p-3 ${div.color === "blue" ? "bg-tech-blue/10 text-tech-blue" : "bg-gold/10 text-gold"} shrink-0 transition-all duration-300 hover:scale-110 hover:bg-gold/20`}
                >
                  {div.icon}
                </Link>
                <div className="flex-1 min-w-0">
                  <h3 className="text-foreground" style={{ fontSize: "16px", fontWeight: 600 }}>
                    <Link to={div.path} className="hover:text-gold transition-colors duration-300">
                      {div.name}
                    </Link>
                  </h3>
                  <p className="text-muted-foreground mt-1" style={{ fontSize: "14px" }}>
                    {div.description}
                  </p>
                </div>
                <ArrowRight className="division-card__arrow w-4 h-4 text-muted-foreground" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="TRAJECTORY"
              title="Expansion Roadmap"
              description="A structured timeline of enterprise development, from foundation through current operations to planned expansion."
            />
          </Reveal>

          <div className="mt-16 relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gold/20 -translate-x-1/2" />

            <div className="space-y-8">
              {milestones.map((milestone, idx) => (
                <Reveal
                  key={milestone.year}
                  delay={idx * 90}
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
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-foreground mb-6"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 600, lineHeight: 1.3 }}
          >
            Ready to Engage?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10" style={{ fontSize: "15px", lineHeight: "1.8" }}>
            Whether you're seeking enterprise web development, exploring property investment partnerships, or investigating strategic business opportunities —
            connect with the enterprise.
          </p>
          <MagneticGlowButton to="/contact">
            Contact Us
            <ArrowRight className="motion-arrow w-4 h-4 ml-2" />
          </MagneticGlowButton>
        </Reveal>
      </section>
    </div>
  );
}
