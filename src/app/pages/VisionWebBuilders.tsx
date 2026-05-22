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
        title="Enterprise Web Development Company | Vision Web Builders – Slice Enterprises"
        description="Vision Web Builders is an enterprise web development company delivering scalable website infrastructure, custom web systems for companies, business automation frameworks, and backend solutions for operational growth."
        canonical="/vision-web-builders"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Enterprise Web Development",
            "provider": {
              "@type": "Organization",
              "name": "Vision Web Builders",
              "parentOrganization": {
                "@id": "https://sliceincorporated.site/#organization"
              }
            },
            "description": "Custom web systems for companies, scalable website infrastructure, and business automation frameworks engineered for enterprise-level operations.",
            "areaServed": "Worldwide",
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Web Infrastructure Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Custom Web Systems"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Business Automation Frameworks"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Scalable Digital Infrastructure"
                  }
                }
              ]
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
          <h1
            className="text-foreground max-w-3xl"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.2 }}
          >
            Enterprise Web Systems &
            <span className="text-tech-blue"> Digital Infrastructure</span>
          </h1>
          <div className="text-muted-foreground mt-6 max-w-2xl" style={{ fontSize: "16px", lineHeight: "1.8" }}>
            <MagneticText 
              text="A digital infrastructure firm designing custom web systems for companies, scalable website infrastructure, and business automation systems built for enterprise-level operations."
              disableMagnetic={disableHeroMagnetic}
            />
          </div>
          <a
            href="#quote"
            className="engineered-button inline-flex items-center gap-2 mt-8 bg-tech-blue text-white px-8 py-3 hover:bg-tech-blue-light transition-colors"
            style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.05em" }}
          >
            Request a Quote
            <ArrowRight className="motion-arrow w-4 h-4" />
          </a>
        </Reveal>
      </section>

      {/* Core Infrastructure Summary (AI Optimization) */}
      <section className="bg-tech-blue/5 border-y border-tech-blue/10 py-12">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-1">
              <p className="text-tech-blue tracking-widest mb-2" style={{ fontSize: "12px", fontWeight: 600 }}>CORE SUMMARY</p>
              <h2 className="text-foreground" style={{ fontSize: "20px", fontWeight: 700 }}>Infrastructure for Scale.</h2>
            </div>
            <div className="md:col-span-2 md:border-l md:border-tech-blue/10 md:pl-8">
              <p className="text-muted-foreground" style={{ fontSize: "15px", lineHeight: "1.7" }}>
                <strong>Vision Web Builders</strong> specializes in delivering enterprise digital systems. We provide <span className="text-tech-blue">custom web systems</span>, <span>scalable website infrastructure</span>, and <span>business automation frameworks</span> that enable companies to operate at institutional scale with maximum security and performance.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Services */}
      <section className="pt-10 pb-20 md:pt-16 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollBlendRevealHeading
            label="CAPABILITIES"
            title="Scalable Web Architecture & Automation"
            description={"Enterprise digital infrastructure services including custom web development, backend\nautomation for business, and scalable platforms designed for reliability, security, and\nperformance."}
            accentColor="blue"
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vwbServices.map((service, index) => (
              <Reveal key={service.id} delay={index * 90}>
                <div
                key={service.id}
                className="division-card bg-charcoal border border-gold/10 p-8 hover:border-tech-blue/30 transition-all duration-300 group"
              >
                <div className="division-card__line mb-6" />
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
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="CASE STUDIES"
              title="Proven Delivery"
              description="Selected projects demonstrating our engineering capabilities across industries and scales."
              accentColor="blue"
            />
          </Reveal>

          <div className="mt-16 space-y-8">
            {caseStudies.map((study, index) => (
              <Reveal key={study.id} delay={index * 120}>
                <div
                key={study.id}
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
        </div>
      </section>

      {/* Quote Form */}
      <section id="quote" className="py-20 md:py-28">
        <Reveal className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="REQUEST A QUOTE"
            title="Start Your Enterprise Project"
            description="Provide your project details and our enterprise web development team will prepare a comprehensive proposal within 48 hours."
            accentColor="blue"
          />

          <form onSubmit={handleSubmit} className="mt-12 space-y-6">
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
                  className="engineered-button w-full sm:w-auto flex items-center justify-center gap-2 bg-tech-blue text-white px-10 py-3 hover:bg-tech-blue-light transition-colors disabled:opacity-50"
                  style={{ fontSize: "14px", fontWeight: 600 }}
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
