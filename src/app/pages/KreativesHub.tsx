import { memo, useEffect, useState, useRef } from "react";
import { useForm, ValidationError } from "@formspree/react";
import {
  Music, Star, Search, Mic, Sliders, Headphones,
  Building2, FileText, Film, Camera, ArrowRight, Send, Sparkles, CheckCircle2,
} from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { SectionHeading } from "../components/SectionHeading";
import { SEO } from "../components/SEO";
import { Helmet } from "react-helmet-async";
import { KineticText } from "../components/KineticText";
import { kreativeServices, portfolioItems, IMAGES } from "../data/mock-data";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Reveal } from "../components/Reveal";
import { ZoomReveal } from "../components/ZoomReveal";
import { MagneticGlowCard } from "../components/ui/MagneticGlowCard";
import { toast, Toaster } from "sonner";
import { AutoCorrectText } from "../components/AutoCorrectText";
import { EnergyButton } from "../components/EnergyButton";
import { SparkleTrail } from "../components/SparkleTrail";
import { CoinAttractionButton } from "../components/CoinAttractionButton";

const serviceIcons: Record<string, React.ReactNode> = {
  Music: <Music className="w-5 h-5" />,
  Star: <Star className="w-5 h-5" />,
  Search: <Search className="w-5 h-5" />,
  Mic: <Mic className="w-5 h-5" />,
  Sliders: <Sliders className="w-5 h-5" />,
  Headphones: <Headphones className="w-5 h-5" />,
  Building2: <Building2 className="w-5 h-5" />,
  FileText: <FileText className="w-5 h-5" />,
  Film: <Film className="w-5 h-5" />,
  Camera: <Camera className="w-5 h-5" />,
};

const ServicesSectionHeading = memo(function ServicesSectionHeading() {
  return (
    <Reveal>
      <div className="text-center">
        <p
          className="text-gold tracking-widest mb-4 kinetic-pulse"
          style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.2em" }}
        >
          SERVICES
        </p>
        <h2
          className="text-foreground mb-4"
          style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 600, lineHeight: 1.2 }}
        >
          <KineticText text="Brand & Commercial Production Capabilities" effect="wave" staggerDelay={0.04} />
        </h2>
        <div className="w-16 h-0.5 bg-gold mb-6 mx-auto" />
        <p
          className="text-muted-foreground max-w-2xl mx-auto"
          style={{ fontSize: "15px", lineHeight: "1.8" }}
        >
          Media production for businesses, brand content production, audio engineering services, and creative strategy — delivered with operational structure and measurable standards.
        </p>
      </div>
    </Reveal>
  );
});

export function KreativesHub() {
  const [state, handleSubmit] = useForm(import.meta.env.VITE_FORMSPREE_KREATIVES_ID || "mnjbyael");

  // Handle direct links with hashes (e.g., #request-access) on load
  useEffect(() => {
    const { hash } = window.location;
    if (hash) {
      const id = hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        // Small delay to ensure the component and its animations context are ready
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 800);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  /* ── Scroll-up reveal: Hero → Services Grid ── */
  const contentRef = useRef<HTMLElement>(null);
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Track the window where the top of the content slides from bottom of viewport to top of viewport */
  const { scrollYProgress } = useScroll({
    target: contentRef,
    offset: ["start end", "start start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  /* Content section folds up (3D hinge effect) */
  const contentRotateX = useTransform(scrollYProgress, [0, 1], ["-45deg", "0deg"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [0.3, 1]);

  const servicesScrollRef = useRef<HTMLDivElement>(null);
  const servicesViewportRef = useRef<HTMLDivElement>(null);
  const servicesTrackRef = useRef<HTMLDivElement>(null);
  const [servicesProgress, setServicesProgress] = useState(0);
  const [servicesMaxTranslate, setServicesMaxTranslate] = useState(0);

  const { scrollYProgress: servicesScrollProgress } = useScroll({
    target: servicesScrollRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(servicesScrollProgress, "change", (latest) => {
    setServicesProgress(latest);
  });

  useEffect(() => {
    const updateServicesMetrics = () => {
      const viewportEl = servicesViewportRef.current;
      const trackEl = servicesTrackRef.current;

      if (!viewportEl || !trackEl) {
        return;
      }

      setServicesMaxTranslate(Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth));
    };

    updateServicesMetrics();
    window.addEventListener("resize", updateServicesMetrics);

    return () => {
      window.removeEventListener("resize", updateServicesMetrics);
    };
  }, []);

  const servicesTrackX = useTransform(servicesScrollProgress, [0, 1], [0, -servicesMaxTranslate]);


  return (
    <div>
      <SparkleTrail />
      <Toaster position="top-right" theme="dark" />
      <SEO
        title="Professional Music Production Studio & Media Services Nigeria | The Kreative's Hub – Slice Enterprises"
        description="The Kreative's Hub is a professional music production studio and media production company in Nigeria. We offer audio engineering, mixing, mastering, podcast production, brand video, and photography for artists and businesses."
        canonical="/kreatives-hub"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Professional Music & Media Production Nigeria",
            "provider": {
              "@id": "https://sliceincorporated.site/#organization"
            },
            "serviceType": "Media Production",
            "areaServed": "Nigeria",
            "url": "https://sliceincorporated.site/kreatives-hub",
            "description": "Professional music production studio and commercial media production services in Nigeria including audio engineering, mixing, mastering, podcast production, brand video production, and photography."
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What music production services are available at The Kreative's Hub?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "The Kreative's Hub offers music recording, mixing, mastering, audio engineering, beat production, vocal production, and artist development services. We work with funded artists, indie musicians, and commercial brands in Nigeria."
                }
              },
              {
                "@type": "Question",
                "name": "Does The Kreative's Hub do podcast production in Nigeria?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. We offer full podcast production services including recording, editing, mixing, branding, and distribution strategy. Whether you're launching a new podcast or improving an existing one, our team handles all technical and creative aspects."
                }
              },
              {
                "@type": "Question",
                "name": "Does The Kreative's Hub offer brand video production or photography?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. We produce brand videos, promotional content, event coverage, product photography, and social media visual assets for businesses and brands. Our studio is equipped with 4K and 8K video production equipment and professional lighting rigs."
                }
              },
              {
                "@type": "Question",
                "name": "What is the Young Dreamers program?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Young Dreamers is a free mentorship and development program from The Kreative's Hub for emerging young creatives in Nigeria. It provides structured mentorship from industry professionals, studio access, skill development workshops, and portfolio guidance. Applications are accepted through the online form."
                }
              },
              {
                "@type": "Question",
                "name": "How do I submit a project request to The Kreative's Hub?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Fill out the project request form on this page with your name, email, required service, and project details. Our creative team will review your submission and respond with a proposal within 48 hours."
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
                "name": "The Kreative's Hub",
                "item": "https://sliceincorporated.site/kreatives-hub"
              }
            ]
          }
        ]}
      />

      {/* Scroll-up reveal wrapper grouping BOTH Hero and Content */}
      <div className="scroll-reveal-wrap">
        <motion.section
          className="scroll-reveal-hero relative min-h-screen flex items-center overflow-hidden"
          style={
            prefersReducedMotion ? undefined : { scale: heroScale, opacity: heroOpacity }
          }
        >
          <div className="absolute inset-0">
            <ImageWithFallback
              src={IMAGES.studio}
              alt="The Kreative's Hub — professional music production and media engineering studio"
              className="w-full h-full object-cover opacity-15"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-navy/70 to-navy" />
          </div>
          <Reveal className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" delay={60}>
            <div
              className="text-gold tracking-widest mb-4 flex items-center min-h-[24px]"
              style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.3em", textTransform: "uppercase" }}
            >
              <AutoCorrectText
                phrases={[
                  "BASIC STUDIO TIME ❌",
                  "JUST MAKING BEATS ❌",
                  "THE KREATIVE'S HUB ✅"
                ]}
              />
            </div>
            <h1
              className="text-foreground max-w-3xl kinetic-breathe"
              style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em" }}
            >
              Professional Music &
              <span className="text-gold kinetic-float" style={{ display: "inline-block" }}> Media Production</span>
            </h1>
            <p className="text-muted-foreground mt-6 max-w-2xl" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Nigeria's professional music production studio and media production company. We handle music recording, mixing, mastering, podcast production, brand video, photography, and creative strategy for artists and commercial brands.
            </p>
          </Reveal>
        </motion.section>

        {/* Services Grid — floats up over the pinned Hero in 3D */}
        <motion.section
          ref={contentRef}
          className="scroll-reveal-content py-20 md:py-28"
          style={
            prefersReducedMotion
              ? undefined
              : {
                rotateX: contentRotateX,
                opacity: contentOpacity,
                transformOrigin: "top center",
              }
          }
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div ref={servicesScrollRef} className="relative mt-2 h-[260vh]">
              <div className="sticky top-16 md:top-20">
                <ServicesSectionHeading />

                <div ref={servicesViewportRef} className="mt-16 overflow-hidden">
                  <motion.div
                    ref={servicesTrackRef}
                    className="flex gap-4 w-max pr-4"
                    style={{ x: servicesTrackX }}
                  >
                    {kreativeServices.map((service, index) => {
                      const normalizedCenter =
                        kreativeServices.length > 1 ? index / (kreativeServices.length - 1) : 0;
                      const distanceFromCenter = Math.abs(servicesProgress - normalizedCenter);
                      const scale = Math.max(0.82, 1.08 - distanceFromCenter * 1.25);

                      return (
                        <motion.div
                          key={service.title}
                          style={{ scale }}
                          className="origin-center transition-transform duration-150"
                        >
                          <div className="division-card bg-charcoal border border-gold/10 p-6 hover:border-gold/25 transition-all duration-300 group w-[260px] sm:w-[280px]">
                            <div className="division-card__line mb-4" />
                            <div className="p-2.5 bg-gold/10 text-gold w-fit mb-4 group-hover:bg-gold/20 transition-colors">
                              {serviceIcons[service.icon]}
                            </div>
                            <h3 className="text-foreground mb-2" style={{ fontSize: "15px", fontWeight: 600 }}>
                              <KineticText text={service.title} effect="wave" staggerDelay={0.05} />
                            </h3>
                            <p className="text-muted-foreground" style={{ fontSize: "13px", lineHeight: "1.6" }}>
                              {service.description}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </div>

      {/* Portfolio */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <p
                className="text-gold tracking-widest mb-4 kinetic-pulse"
                style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.2em" }}
              >
                PORTFOLIO
              </p>
              <h2
                className="text-foreground mb-4 kinetic-breathe"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em" }}
              >
                Selected Work
              </h2>
              <div className="w-16 h-0.5 bg-gold mb-6 mx-auto" />
              <p className="text-muted-foreground max-w-2xl mx-auto" style={{ fontSize: "15px", lineHeight: "1.8" }}>
                A curated selection of recent productions across music, film, photography, and audio engineering.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolioItems.map((item, index) => (
              <ZoomReveal key={item.id} delay={index * 100}>
                <div
                  className="group division-card relative overflow-hidden bg-navy border border-gold/10"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      className="division-card__bg w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="division-card__line mb-3" />
                    <p className="text-gold mb-1" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em" }}>
                      {item.category.toUpperCase()}
                    </p>
                    <h3 className="text-foreground mb-2 group-hover:kinetic-float transition-all" style={{ fontSize: "18px", fontWeight: 600, display: "inline-block" }}>
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground" style={{ fontSize: "13px" }}>{item.description}</p>
                  </div>
                </div>
              </ZoomReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Production Capabilities */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal className="relative" delay={60}>
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={IMAGES.filmProduction}
                  alt="Professional media production equipment and studio infrastructure at The Kreative's Hub"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 border-b-2 border-r-2 border-gold/30" />
            </Reveal>
            <Reveal delay={150}>
              <SectionHeading
                label="INFRASTRUCTURE"
                title="Studio & Recording Infrastructure"
                description="Professional recording studio services and production infrastructure supporting projects from concept to completion — backed by industry-standard equipment and experienced engineers."
                align="left"
                typewriter
              />
              <div className="mt-8 space-y-4">
                {[
                  "Acoustically treated recording studios",
                  "4K & 8K video production equipment",
                  "Professional lighting & photography rigs",
                  "Industry-standard DAW & mixing consoles",
                  "Post-production & color grading suites",
                  "Podcast recording & editing stations",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-gold shrink-0" />
                    <p className="text-muted-foreground" style={{ fontSize: "14px" }}>{item}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Young Dreamers */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <Reveal>
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-5 h-5 text-gold" />
                <p
                  className="text-gold tracking-widest"
                  style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.2em" }}
                >
                  YOUNG DREAMERS PROGRAM
                </p>
              </div>
              <h2
                className="text-foreground mb-4 kinetic-breathe"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.01em" }}
              >
                Nurturing the Next Generation of <span className="text-gold" style={{ display: "inline-block" }}>Creatives</span>
              </h2>
              <div className="w-12 h-0.5 bg-gold mb-6" />
              <p className="text-muted-foreground mb-8" style={{ fontSize: "15px", lineHeight: "1.8" }}>
                Young Dreamers is our free dedicated development program for emerging young talent. We provide
                mentorship, studio access, skill development workshops, and guided project experience to
                help aspiring creatives build professional foundations.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  "Structured mentorship from industry professionals",
                  "Studio access and hands-on production experience",
                  "Skill development workshops and masterclasses",
                  "Portfolio development and career guidance",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-gold shrink-0" />
                    <p className="text-muted-foreground" style={{ fontSize: "14px" }}>{item}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Access Request CTA */}
            <ZoomReveal delay={0.13}>
              <MagneticGlowCard
                id="request-access"
                className="division-card border border-gold/10 rounded-xl scroll-mt-24"
                style={{ perspective: "1000px" }}
              >
                <div className="division-card__line mb-6" />
                <div className="p-3 bg-gold/10 text-gold w-fit mb-6 pointer-events-none">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-foreground mb-4 shimmer-text" style={{ fontSize: "18px", fontWeight: 600 }}>
                  Request Program Access
                </h3>
                <p className="text-muted-foreground mb-8 pointer-events-none" style={{ fontSize: "14px", lineHeight: "1.7" }}>
                  Interested in joining the Young Dreamers program? Fill out our short application form
                  and our team will review your submission and get back to you.
                </p>
                <CoinAttractionButton
                  href="https://docs.google.com/forms/d/e/1FAIpQLSeRlUuYNcUCQXy5qvlycVMMxwcfZLlQwjq-Riyxem0At9IbFQ/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="engineered-button engineered-button--primary inline-flex items-center justify-center gap-2 bg-gold text-navy-brand py-3 px-8 hover:bg-gold-light transition-colors w-full sm:w-auto mt-auto"
                  style={{ fontSize: "14px", fontWeight: 600 }}
                >
                  Apply Now
                  <ArrowRight className="motion-arrow w-4 h-4" />
                </CoinAttractionButton>
              </MagneticGlowCard>
            </ZoomReveal>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-28 bg-navy/50">
        <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gold tracking-widest mb-4 kinetic-pulse" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.2em" }}>
              FAQ
            </p>
            <h2 className="text-foreground mb-4" style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 600, lineHeight: 1.2 }}>
              <KineticText text="Common Questions About Music & Media Production" effect="wave" staggerDelay={0.03} />
            </h2>
            <div className="w-16 h-0.5 bg-gold mb-6 mx-auto" />
            <p className="text-muted-foreground max-w-2xl mx-auto" style={{ fontSize: "15px", lineHeight: "1.8" }}>
              Answers to what artists and brands ask most often before starting a project with The Kreative's Hub.
            </p>
          </div>
          <div className="mt-12 space-y-8">
            {[
              {
                q: "What music production services do you offer?",
                a: "We offer music recording, mixing, mastering, audio engineering, beat production, vocal production, and artist development. We work with funded artists, indie musicians, and commercial brands in Nigeria."
              },
              {
                q: "Do you produce podcasts in Nigeria?",
                a: "Yes. We offer full podcast production services: recording, editing, mixing, branding, and distribution strategy. Whether launching a new podcast or improving an existing one, our team handles all technical and creative aspects."
              },
              {
                q: "Do you do brand video production or photography?",
                a: "Yes. We produce brand videos, promotional content, event coverage, product photography, and social media visuals for businesses and brands. Our studio is equipped with 4K and 8K production equipment and professional lighting."
              },
              {
                q: "What is the Young Dreamers program and how do I apply?",
                a: "Young Dreamers is a free mentorship program for emerging young creatives in Nigeria. It provides studio access, professional mentorship, skill workshops, and portfolio guidance. Apply through the online application form linked on this page."
              },
              {
                q: "How do I submit a project to The Kreative's Hub?",
                a: "Fill out the project request form below with your name, email, required service, and project details. Our creative team will review and respond within 48 hours."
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

      {/* Project Request */}
      <section className="py-20 md:py-28">
        <Reveal className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gold tracking-widest mb-4 kinetic-pulse" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.2em" }}>
              START A PROJECT
            </p>
            <h2 className="text-foreground mb-4 kinetic-breathe" style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 700, lineHeight: 1.2 }}>
              Submit a Project Request
            </h2>
            <div className="w-16 h-0.5 bg-gold mb-6 mx-auto" />
            <p className="text-muted-foreground max-w-2xl mx-auto" style={{ fontSize: "15px", lineHeight: "1.8" }}>
              Tell us about your creative project and our production team will prepare a tailored proposal.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-12 space-y-6">
            {state.succeeded ? (
              <div className="flex flex-col items-center justify-center py-16 text-center bg-charcoal border border-gold/20">
                <CheckCircle2 className="w-12 h-12 text-gold mb-4" />
                <h4 className="text-foreground mb-2" style={{ fontSize: "18px", fontWeight: 600 }}>Request Submitted</h4>
                <p className="text-muted-foreground" style={{ fontSize: "14px" }}>
                  Our creative team will reach out within 48 hours.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                      style={{ fontSize: "14px" }}
                    />
                    <ValidationError prefix="Name" field="name" errors={state.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                  </div>
                  <div>
                    <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                      style={{ fontSize: "14px" }}
                    />
                    <ValidationError prefix="Email" field="email" errors={state.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                  </div>
                </div>
                <div>
                  <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Service Required *</label>
                  <select
                    name="service"
                    required
                    className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none appearance-none"
                    style={{ fontSize: "14px" }}
                  >
                    <option value="">Select a Service</option>
                    {kreativeServices.map((s) => (
                      <option key={s.title} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Project Details *</label>
                  <textarea
                    name="description"
                    required
                    rows={5}
                    placeholder="Describe your project, timeline, and any specific requirements..."
                    className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none resize-none"
                    style={{ fontSize: "14px" }}
                  />
                  <ValidationError prefix="Description" field="description" errors={state.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                </div>
                <EnergyButton
                  type="submit"
                  theme="gold"
                  disabled={state.submitting}
                  className="engineered-button engineered-button--primary flex items-center justify-center gap-2 bg-gold text-navy-brand px-10 py-3 hover:bg-gold-light transition-colors disabled:opacity-50"
                  style={{ fontSize: "14px", fontWeight: 600 }}
                >
                  {state.submitting ? (
                    <>Processing...</>
                  ) : (
                    <>
                      <Send className="motion-arrow w-4 h-4" />
                      Submit Request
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
