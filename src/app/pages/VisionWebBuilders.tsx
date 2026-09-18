import { useEffect, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import {
  Globe, Puzzle, GraduationCap, Shield, Building, Cpu,
  ArrowRight, CheckCircle2, ChevronRight, Send
} from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { SEO } from "../components/SEO";
import { vwbServices, caseStudies, IMAGES } from "../data/mock-data";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Reveal } from "../components/Reveal";
import { AIThinkingText } from "../components/AIThinkingText";
import { MagneticText } from "../components/MagneticText";
import { toast, Toaster } from "sonner";
import { EnergyButton } from "../components/EnergyButton";
import { CodeTrail } from "../components/CodeTrail";
import { ScrollBlendRevealHeading } from "../components/ScrollBlendRevealHeading";
import { ScrollTypewriter } from "../components/ScrollTypewriter";

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-6 h-6" />,
  Puzzle: <Puzzle className="w-6 h-6" />,
  GraduationCap: <GraduationCap className="w-6 h-6" />,
  Shield: <Shield className="w-6 h-6" />,
  Building: <Building className="w-6 h-6" />,
  Cpu: <Cpu className="w-6 h-6" />,
};

const budgetRanges = ["$5,000 - $15,000", "$15,000 - $50,000", "$50,000 - $150,000", "$150,000+", "Custom / TBD"];
const timelines = ["1-3 Months", "3-6 Months", "6-12 Months", "12+ Months", "Flexible"];
const projectTypes = ["Website", "Web Application", "Plugin / Integration", "School System", "Surveillance System", "Enterprise Software", "Automation", "Other"];

export function VisionWebBuilders() {
  const [showCodeTrail, setShowCodeTrail] = useState(false);
  const [disableHeroMagnetic, setDisableHeroMagnetic] = useState(false);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const [state, handleSubmit] = useForm(import.meta.env.VITE_FORMSPREE_VWB_ID || "mnjbyael");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const updateCodeTrail = (e: MediaQueryList | MediaQueryListEvent) => {
      setShowCodeTrail(e.matches);
    };

    updateCodeTrail(mediaQuery);
    mediaQuery.addEventListener("change", updateCodeTrail);

    return () => {
      mediaQuery.removeEventListener("change", updateCodeTrail);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const compactMotionQuery = window.matchMedia("(max-width: 1023px)");
    const updateMagneticMode = (e: MediaQueryList | MediaQueryListEvent) => {
      setDisableHeroMagnetic(e.matches);
      setIsCompactViewport(e.matches);
    };

    updateMagneticMode(compactMotionQuery);
    compactMotionQuery.addEventListener("change", updateMagneticMode);

    return () => {
      compactMotionQuery.removeEventListener("change", updateMagneticMode);
    };
  }, []);


  return (
    <div className="overflow-x-clip">
      {showCodeTrail && <CodeTrail />}
      <Toaster position="top-right" theme="dark" />
      <SEO
        title="Professional Website Development for Businesses in Nigeria | Vision Web Builders – Slice Enterprises"
        description="Vision Web Builders builds professional websites, web apps, school systems, and custom business software for companies in Nigeria. Enterprise-grade digital infrastructure starting from $5,000. Request a free quote."
        canonical="/vision-web-builders"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Enterprise Web Development Nigeria",
            "provider": {
              "@type": "Organization",
              "name": "Vision Web Builders",
              "parentOrganization": {
                "@id": "https://sliceincorporated.site/#organization"
              }
            },
            "description": "Professional website development for businesses in Nigeria. Custom web systems, web applications, school management systems, business automation software, and enterprise digital infrastructure.",
            "areaServed": ["Nigeria", "Worldwide"],
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Web Development Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Business Website Development",
                    "description": "Professional websites for small businesses and startups in Nigeria"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Custom Web Applications",
                    "description": "Enterprise-grade web applications and portals for companies"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "School Management Systems",
                    "description": "Digital school management and e-learning platforms for institutions"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Business Automation Software",
                    "description": "Custom automation systems and backend infrastructure for operational businesses"
                  }
                }
              ]
            }
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "How much does it cost to build a business website in Nigeria?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Vision Web Builders prices projects based on scope and complexity. Standard business websites start from $5,000. Custom web applications and enterprise systems range from $15,000 to $150,000+. We provide a detailed proposal after an initial consultation. Fill out the quote form to get started."
                }
              },
              {
                "@type": "Question",
                "name": "How long does it take to build a website for my business?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Standard business websites typically take 1–3 months. Web applications and custom platforms take 3–6 months. Complex enterprise systems such as school portals, ERP software, or surveillance integrations may take 6–12 months. All timelines are confirmed in the project proposal."
                }
              },
              {
                "@type": "Question",
                "name": "What types of websites and digital systems does Vision Web Builders build?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Vision Web Builders builds: business websites, e-commerce stores, web applications, school management systems, hospital and clinic portals, government and institutional platforms, CCTV and surveillance dashboards, business automation systems, and custom enterprise software. We serve startups, SMEs, schools, hospitals, and government agencies in Nigeria and globally."
                }
              },
              {
                "@type": "Question",
                "name": "Can Vision Web Builders build a website for a small business or startup?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Vision Web Builders works with businesses of all sizes — from early-stage startups to established corporations. We tailor the scope and pricing to match your budget and goals. Contact us or fill out the quote form to discuss your project."
                }
              },
              {
                "@type": "Question",
                "name": "How do I get a website quote from Vision Web Builders?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Fill out the quote request form on this page with your project type, budget range, timeline, and project description. Our engineering team will review your submission and respond with a proposal within 48 hours."
                }
              }
            ]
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
                "name": "Vision Web Builders",
                "item": "https://sliceincorporated.site/vision-web-builders"
              }
            ]
          }
        ]}
      />

      {/* Hero */}
      <section className="relative pt-20 pb-10 md:pt-28 md:pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={IMAGES.webDev}
            alt="Vision Web Builders — enterprise web development and scalable digital infrastructure engineering"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/70 to-navy" />
        </div>
        <Reveal className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" delay={60}>
          <div className="flex items-center gap-4 mb-6">
            <div className="swiss-rule w-12" />
            <div
              className="swiss-overline"
              style={{ fontSize: "11px" }}
            >
              <ScrollTypewriter text="ENTERPRISE DIGITAL INFRASTRUCTURE" tag="span" />
            </div>
          </div>
          <div
            className="text-tech-blue tracking-widest mb-4 flex items-center h-[24px]"
            style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.3em" }}
          >
            {isCompactViewport ? (
              <span className="text-tech-blue/90">→ VISION WEB BUILDERS</span>
            ) : (
              <AIThinkingText 
                thinkingLines={[
                  "initializing system architecture...",
                  "analyzing scale parameters...",
                  "compiling infrastructure nodes...",
                  "routing secure endpoints...",
                  "verifying network integrity...",
                  "optimizing payload delivery...",
                  "establishing quantum sync..."
                ]}
                finalText="VISION WEB BUILDERS"
              />
            )}
          </div>
          <hr className="swiss-rule mb-6 w-20" />
          <h1
            className="text-foreground max-w-4xl"
            style={{ fontSize: "clamp(2.5rem, 5.5vw, 4rem)", fontWeight: 900, lineHeight: 0.95, letterSpacing: "-0.03em", textTransform: "uppercase" }}
          >
            Scalable Systems For <span className="text-tech-blue">Digital Infrastructure</span>
          </h1>
          <div className="text-muted-foreground mt-6 max-w-2xl" style={{ fontSize: "16px", lineHeight: "1.8" }}>
            <MagneticText 
              text="Nigeria's enterprise web development company. We build professional websites, web applications, school systems, automation software, and custom digital infrastructure for businesses of all sizes."
              disableMagnetic={disableHeroMagnetic}
            />
          </div>
          <hr className="swiss-rule--thin my-8 w-full max-w-2xl" />
          <a
            href="#quote"
            className="engineered-button inline-flex items-center gap-2 mt-0 bg-[var(--swiss-red)] text-white px-10 py-3.5 hover:bg-red-600 transition-colors uppercase tracking-widest"
            style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.2em" }}
          >
            Get a Project Quote
            <ArrowRight className="motion-arrow w-4 h-4" />
          </a>
        </Reveal>
      </section>

      {/* Core Infrastructure Summary */}
      <section className="py-12 relative">
        <hr className="swiss-rule absolute top-0 left-0 right-0" />
        <hr className="swiss-rule absolute bottom-0 left-0 right-0" />
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-tech-blue/10">
            <div className="md:col-span-1 pt-4 md:pt-0">
              <span className="swiss-mono-index block mb-2">01</span>
              <p className="text-tech-blue font-semibold tracking-widest mb-2" style={{ fontSize: "12px", letterSpacing: "0.2em" }}>
                CORE SUMMARY
              </p>
              <h2 className="text-foreground" style={{ fontSize: "20px", fontWeight: 700 }}>Infrastructure for Scale.</h2>
            </div>
            <div className="md:col-span-3 md:border-l md:border-tech-blue/10 md:pl-8 flex items-center">
              <p className="text-muted-foreground" style={{ fontSize: "15px", lineHeight: "1.7" }}>
                <strong>Vision Web Builders</strong> specializes in delivering enterprise digital systems. We provide <span className="text-tech-blue">custom web systems</span>, <span>scalable website infrastructure</span>, and <span>business automation frameworks</span> that enable companies to operate at institutional scale with maximum security and performance.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Services */}
      <section className="py-20 md:py-28">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-0">
            <div className="flex items-baseline gap-4 mb-3">
              <span className="swiss-mono-index">02</span>
              <span className="swiss-overline">CAPABILITIES</span>
            </div>
            <hr className="swiss-rule w-20 mb-6" />
            <h2 className="swiss-display text-foreground mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Scalable Web Architecture & Automation
            </h2>
            <hr className="swiss-rule--thin my-6" />
            <p className="text-muted-foreground max-w-2xl" style={{ fontSize: "15px", lineHeight: "1.8" }}>
              Enterprise digital infrastructure services including custom web development, backend automation for business, and scalable platforms designed for reliability, security, and performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {vwbServices.map((service, index) => (
              <Reveal key={service.id} delay={index * 90}>
                <div
                  className="division-card bg-charcoal border-l-[3px] border-l-[var(--swiss-red)] border-t border-r border-b border-gold/10 p-8 hover:border-gold/20 transition-all duration-300 group"
                >
                  <span className="swiss-mono-index mb-4 block">0{index + 1}</span>
                  <div className="p-3 bg-tech-blue/10 text-tech-blue w-fit mb-6 group-hover:bg-tech-blue/20 transition-colors">
                    {iconMap[service.icon]}
                  </div>
                  <h3 className="text-foreground mb-3" style={{ fontSize: "17px", fontWeight: 600 }}>
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6" style={{ fontSize: "14px", lineHeight: "1.7" }}>
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-tech-blue shrink-0" />
                        <span className="text-muted-foreground" style={{ fontSize: "13px" }}>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Case Studies */}
      <section className="py-20 md:py-28 bg-charcoal border-y border-gold/10">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-0">
            <div className="flex items-baseline gap-4 mb-3">
              <span className="swiss-mono-index">03</span>
              <span className="swiss-overline">CASE STUDIES</span>
            </div>
            <hr className="swiss-rule w-20 mb-6" />
            <h2 className="swiss-display text-foreground mb-4" style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}>
              Proven Delivery
            </h2>
            <p className="text-muted-foreground max-w-xl" style={{ fontSize: "15px", lineHeight: "1.8" }}>
              Selected projects demonstrating our engineering capabilities across industries and scales.
            </p>
          </div>

          <div className="mt-16 space-y-8">
            {caseStudies.map((study, index) => (
              <Reveal key={study.id} delay={index * 120}>
                <div
                  className="division-card grid grid-cols-1 lg:grid-cols-3 gap-0 bg-navy border border-gold/10 overflow-hidden group"
                >
                  <div className="aspect-[16/10] lg:aspect-auto overflow-hidden">
                    <ImageWithFallback
                      src={study.image}
                      alt={study.title}
                      className="division-card__bg w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="lg:col-span-2 p-8 md:p-10 flex flex-col justify-center">
                    <div className="division-card__line mb-4" />
                    <p className="text-tech-blue mb-2" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em" }}>
                      {study.category.toUpperCase()}
                    </p>
                    <h3 className="text-foreground mb-2" style={{ fontSize: "20px", fontWeight: 600 }}>
                      {study.title}
                    </h3>
                    <p className="text-muted-foreground/60 mb-4" style={{ fontSize: "13px" }}>
                      Client: {study.client}
                    </p>
                    <p className="text-muted-foreground mb-6" style={{ fontSize: "14px", lineHeight: "1.7" }}>
                      {study.description}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {study.results.map((result) => (
                        <span
                          key={result}
                          className="bg-tech-blue/10 text-tech-blue-light border border-tech-blue/20 px-3 py-1"
                          style={{ fontSize: "12px", fontWeight: 500 }}
                        >
                          {result}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-28">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-0">
            <div className="flex items-baseline gap-4 mb-3">
              <span className="swiss-mono-index">04</span>
              <span className="swiss-overline">FAQ</span>
            </div>
            <hr className="swiss-rule w-20 mb-6" />
            <h2 className="swiss-display text-foreground mb-4" style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}>
              Common Questions About Our Web Development Services
            </h2>
            <p className="text-muted-foreground max-w-xl" style={{ fontSize: "15px", lineHeight: "1.8" }}>
              Answers to what businesses most often ask before starting a web project with Vision Web Builders.
            </p>
          </div>

          <div className="mt-12 space-y-8 max-w-4xl">
            {[
              {
                q: "How much does it cost to build a business website in Nigeria?",
                a: "Standard business websites start from $5,000. Custom web applications and enterprise systems range from $15,000 to $150,000+. Pricing is determined by scope, complexity, and timeline. Fill out the quote form below to receive a detailed proposal."
              },
              {
                q: "How long does it take to build a website?",
                a: "Standard business websites typically take 1–3 months. Web applications take 3–6 months. Complex enterprise systems (school portals, automation platforms, surveillance dashboards) may take 6–12 months. All timelines are confirmed in the project proposal after an initial consultation."
              },
              {
                q: "Do you build websites for small businesses and startups?",
                a: "Yes. We work with businesses of all sizes — from early-stage startups to established corporations. We scope and price each project based on your specific needs and budget."
              },
              {
                q: "What kinds of digital systems can Vision Web Builders build?",
                a: "We build: business websites, e-commerce stores, web applications, school management systems, hospital portals, government platforms, CCTV dashboards, business automation software, and custom enterprise solutions. If your business has a digital operations problem, we build the system to solve it."
              },
              {
                q: "How do I get a quote for my project?",
                a: "Fill out the quote request form on this page with your project type, budget range, and description. Our engineering team will review and respond with a proposal within 48 hours."
              }
            ].map((faq, i) => (
              <Reveal key={i} delay={i * 100} className="border-b-[2px] border-b-[var(--swiss-red)]/20 pb-8 last:border-0">
                <h3 className="text-foreground mb-3 flex items-baseline gap-3" style={{ fontSize: "17px", fontWeight: 600 }}>
                  <span className="swiss-mono-index shrink-0">Q{i + 1}</span>
                  {faq.q}
                </h3>
                <p className="text-muted-foreground" style={{ fontSize: "14px", lineHeight: "1.7" }}>{faq.a}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Quote Form */}
      <section id="quote" className="py-20 md:py-28 bg-charcoal border-t border-gold/10">
        <Reveal className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-baseline gap-4 mb-3">
              <span className="swiss-mono-index">05</span>
              <span className="swiss-overline">REQUEST A QUOTE</span>
            </div>
            <hr className="swiss-rule w-20 mb-6" />
            <h2 className="swiss-display text-foreground mb-4" style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}>
              Start Your Enterprise Project
            </h2>
            <p className="text-muted-foreground max-w-xl" style={{ fontSize: "15px", lineHeight: "1.8" }}>
              Provide your project details and our enterprise web development team will prepare a comprehensive proposal within 48 hours.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {state.succeeded ? (
              <div className="flex flex-col items-center justify-center py-16 text-center bg-charcoal border border-tech-blue/20">
                <CheckCircle2 className="w-12 h-12 text-tech-blue mb-4" />
                <h4 className="text-foreground mb-2" style={{ fontSize: "18px", fontWeight: 600 }}>Request Submitted</h4>
                <p className="text-muted-foreground" style={{ fontSize: "14px" }}>
                  Our engineering team will respond within 48 hours.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-tech-blue/50 focus:outline-none"
                      style={{ fontSize: "14px" }}
                    />
                    <ValidationError prefix="Name" field="name" errors={state.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                  </div>
                  <div>
                    <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-tech-blue/50 focus:outline-none"
                      style={{ fontSize: "14px" }}
                    />
                    <ValidationError prefix="Email" field="email" errors={state.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                  </div>
                </div>

                <div>
                  <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Company / Organization</label>
                  <input
                    type="text"
                    name="company"
                    className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-tech-blue/50 focus:outline-none"
                    style={{ fontSize: "14px" }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Project Type *</label>
                    <select
                      name="projectType"
                      required
                      className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-tech-blue/50 focus:outline-none appearance-none"
                      style={{ fontSize: "14px" }}
                    >
                      <option value="">Select Type</option>
                      {projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Budget Range *</label>
                    <select
                      name="budget"
                      required
                      className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-tech-blue/50 focus:outline-none appearance-none"
                      style={{ fontSize: "14px" }}
                    >
                      <option value="">Select Range</option>
                      {budgetRanges.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Timeline *</label>
                    <select
                      name="timeline"
                      required
                      className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-tech-blue/50 focus:outline-none appearance-none"
                      style={{ fontSize: "14px" }}
                    >
                      <option value="">Select Timeline</option>
                      {timelines.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Project Description *</label>
                  <textarea
                    name="description"
                    required
                    rows={5}
                    className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-tech-blue/50 focus:outline-none resize-none"
                    style={{ fontSize: "14px" }}
                    placeholder="Describe your project requirements, objectives, and any technical specifications..."
                  />
                  <ValidationError prefix="Description" field="description" errors={state.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                </div>

                <EnergyButton
                  type="submit"
                  theme="blue"
                  disabled={state.submitting}
                  className="engineered-button w-full sm:w-auto flex items-center justify-center gap-2 bg-[var(--swiss-red)] text-white px-10 py-3.5 hover:bg-red-600 transition-colors disabled:opacity-50 uppercase tracking-widest"
                  style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.2em" }}
                >
                  {state.submitting ? (
                    <>Processing...</>
                  ) : (
                    <>
                      <Send className="motion-arrow w-4 h-4" />
                      Submit Quote Request
                    </>
                  )}
                </EnergyButton>
              </>
            )}
          </form>
        </Reveal>
      </section>
    </div>
  );
}
