import { useForm, ValidationError } from "@formspree/react";
import {
  Mail, Phone, MapPin, Send, Building2, Globe, Music,
  BookOpen, Handshake, ArrowRight, Loader2, CheckCircle2,
} from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { SEO } from "../components/SEO";
import { WordMorphText } from "../components/WordMorphText";
import { NumberTrail } from "../components/NumberTrail";

const branchOptions = [
  { value: "general", label: "General Inquiry", icon: <Mail className="w-4 h-4" /> },
  { value: "verified-property", label: "Verified Property", icon: <Building2 className="w-4 h-4" /> },
  { value: "vision-web-builders", label: "Vision Web Builders", icon: <Globe className="w-4 h-4" /> },
  { value: "kreatives-hub", label: "The Kreative's Hub", icon: <Music className="w-4 h-4" /> },
  { value: "rules-podcast", label: "The Rules Podcast", icon: <BookOpen className="w-4 h-4" /> },
  { value: "partnerships", label: "Strategic Partnerships", icon: <Handshake className="w-4 h-4" /> },
];

const partnershipTypes = [
  "Strategic Collaboration",
  "Developer Partnership",
  "Institutional Alliance",
  "Investment Inquiry",
  "Proposal Submission",
];

export function Contact() {
  const [contactState, handleContactSubmit] = useForm(import.meta.env.VITE_FORMSPREE_CONTACT_ID || "mnjbyael");
  const [partnerState, handlePartnerSubmit] = useForm(import.meta.env.VITE_FORMSPREE_PARTNER_ID || "maqdzwrz");

  return (
    <div>
      <NumberTrail />
      <SEO
        title="Contact & Strategic Partnerships | Slice Enterprises"
        description="Connect with Slice Enterprises for strategic partnerships, investment inquiries, and enterprise collaboration across all divisions."
        canonical="/contact"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Contact & Strategic Partnerships",
            "url": "https://sliceincorporated.site/contact",
            "isPartOf": {
              "@id": "https://sliceincorporated.site/#website"
            },
            "about": {
              "@id": "https://sliceincorporated.site/#organization"
            }
          },
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://sliceincorporated.site/#organization",
            "name": "Slice Enterprises",
            "url": "https://sliceincorporated.site",
            "contactPoint": [
              {
                "@type": "ContactPoint",
                "contactType": "customer support",
                "email": "Sliceenterprises24@gmail.com",
                "telephone": "+234-706-145-5170",
                "areaServed": "NG",
                "availableLanguage": ["en"]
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
                "name": "Contact",
                "item": "https://sliceincorporated.site/contact"
              }
            ]
          }
        ]}
      />

      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="text-gold tracking-widest mb-4 flex items-center min-h-[18px]"
            style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.3em" }}
          >
            <WordMorphText words={["CONTACT", "CONNECT", "COLLABORATE", "PARTNER"]} />
          </div>
          <h1
            className="text-foreground max-w-3xl"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.2 }}
          >
            Connect With the
            <span className="text-gold"> Enterprise</span>
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl" style={{ fontSize: "16px", lineHeight: "1.8" }}>
            Route your inquiry directly to the appropriate division. All submissions are reviewed
            and responded to within 24-48 business hours.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-charcoal border border-gold/10 p-6">
                <h3 className="text-foreground mb-4" style={{ fontSize: "16px", fontWeight: 600 }}>Direct Contact</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-gold mt-1 shrink-0" />
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: "12px", letterSpacing: "0.05em" }}>EMAIL</p>
                      <p className="text-foreground" style={{ fontSize: "14px" }}>Sliceenterprises24@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-gold mt-1 shrink-0" />
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: "12px", letterSpacing: "0.05em" }}>PHONE</p>
                      <p className="text-foreground" style={{ fontSize: "14px" }}>+234 (706) 145 5170</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-gold mt-1 shrink-0" />
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: "12px", letterSpacing: "0.05em" }}>OFFICE</p>
                      <p className="text-foreground" style={{ fontSize: "14px" }}>
                        2nd Floor Polystar Mall Opposite All Saints Anglican Church Bus-stop,<br />
                        After Shoprite Beside ECCIMA Building Enugu
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Division Emails */}
              <div className="bg-charcoal border border-gold/10 p-6">
                <h3 className="text-foreground mb-4" style={{ fontSize: "16px", fontWeight: 600 }}>Division Contacts</h3>
                <div className="space-y-3">
                  {[
                    { name: "Verified Property", email: "Sliceenterprises24@gmail.com" },
                    { name: "Vision Web Builders", email: "michaelonovo680@gmail.com" },
                    { name: "The Kreative's Hub", email: "slicemusic23@gmail.com" },
                    { name: "The Rules Podcast", email: "Sliceenterprises24@gmail.com" },
                  ].map((div) => (
                    <div key={div.name} className="flex items-center justify-between py-2 border-b border-gold/5 last:border-0">
                      <span className="text-muted-foreground" style={{ fontSize: "13px" }}>{div.name}</span>
                      <span className="text-foreground" style={{ fontSize: "12px" }}>{div.email}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-charcoal border border-gold/10 p-8">
                <h3 className="text-foreground mb-2" style={{ fontSize: "20px", fontWeight: 600 }}>General Inquiry</h3>
                <p className="text-muted-foreground mb-8" style={{ fontSize: "14px" }}>
                  Select the appropriate branch to ensure your inquiry reaches the right team.
                </p>

                <form onSubmit={handleContactSubmit} className="space-y-6">
                  {contactState.succeeded ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                      <CheckCircle2 className="w-12 h-12 text-gold mb-4" />
                      <h4 className="text-foreground mb-2" style={{ fontSize: "18px", fontWeight: 600 }}>Inquiry Submitted</h4>
                      <p className="text-muted-foreground" style={{ fontSize: "14px" }}>
                        We'll respond within 24–48 business hours.
                      </p>
                    </div>
                  ) : (
                  <>
                  {/* Branch Selection */}
                  <div>
                    <label className="block text-muted-foreground mb-3" style={{ fontSize: "13px", fontWeight: 500 }}>
                      Route To *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {branchOptions.map((branch) => (
                        <label
                          key={branch.value}
                          className={`flex items-center gap-2 px-4 py-3 border transition-colors text-left cursor-pointer`}
                          style={{ fontSize: "13px", fontWeight: 500 }}
                        >
                          <input
                            type="radio"
                            name="branch"
                            value={branch.label}
                            className="sr-only peer"
                          />
                          <span className="flex items-center gap-2 peer-checked:text-gold text-muted-foreground hover:text-foreground peer-checked:border-gold border-transparent">
                            {branch.icon}
                            <span className="truncate">{branch.label}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                        style={{ fontSize: "14px" }}
                      />
                      <ValidationError prefix="Name" field="name" errors={contactState.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                    </div>
                    <div>
                      <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Email *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                        style={{ fontSize: "14px" }}
                      />
                      <ValidationError prefix="Email" field="email" errors={contactState.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                        style={{ fontSize: "14px" }}
                      />
                    </div>
                    <div>
                      <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Subject *</label>
                      <input
                        type="text"
                        name="subject"
                        required
                        className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                        style={{ fontSize: "14px" }}
                      />
                      <ValidationError prefix="Subject" field="subject" errors={contactState.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Message *</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none resize-none"
                      style={{ fontSize: "14px" }}
                    />
                    <ValidationError prefix="Message" field="message" errors={contactState.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                  </div>

                  <button
                    type="submit"
                    disabled={contactState.submitting}
                    className="flex items-center gap-2 bg-gold text-navy-brand px-10 py-3 hover:bg-gold-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    style={{ fontSize: "14px", fontWeight: 600 }}
                  >
                    {contactState.submitting ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                    ) : (
                      <><Send className="w-4 h-4" /> Submit Inquiry</>
                    )}
                  </button>
                  </>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnerships Section */}
      <section id="partnerships" className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <SectionHeading
                label="PARTNERSHIPS"
                title="Strategic Engagement"
                description="Slice Enterprises engages with institutions, developers, and capital partners aligned with our operational standards and long-term expansion framework."
                align="left"
              />

              <div className="mt-10 space-y-6">
                {[
                  { title: "Strategic Collaborations", desc: "Joint ventures and structured operating partnerships with established enterprises across real estate, media, and digital infrastructure." },
                  { title: "Institutional Alliances", desc: "Long-term alliances with corporate, governmental, and organizational entities aligned with structured growth objectives." },
                  { title: "Developer Partnerships", desc: "Execution partnerships for project development, system deployment, and technical infrastructure initiatives." },
                  { title: "Investment Inquiries", desc: "Structured capital participation opportunities across our multi-division portfolio." },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-1.5 h-1.5 bg-gold shrink-0 mt-2" />
                    <div>
                      <h4 className="text-foreground mb-1" style={{ fontSize: "15px", fontWeight: 600 }}>{item.title}</h4>
                      <p className="text-muted-foreground" style={{ fontSize: "14px" }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Partnership Form */}
            <div className="bg-navy border border-gold/10 p-8">
              <h3 className="text-foreground mb-2" style={{ fontSize: "20px", fontWeight: 600 }}>Submit a Proposal</h3>
              <p className="text-muted-foreground mb-8" style={{ fontSize: "14px" }}>
                Outline your partnership proposal and our strategic team will evaluate alignment.
              </p>

              <form onSubmit={handlePartnerSubmit} className="space-y-4">
                {partnerState.succeeded ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <CheckCircle2 className="w-12 h-12 text-gold mb-4" />
                    <h4 className="text-foreground mb-2" style={{ fontSize: "18px", fontWeight: 600 }}>Proposal Submitted</h4>
                    <p className="text-muted-foreground" style={{ fontSize: "14px" }}>
                      Our strategic team will review and follow up shortly.
                    </p>
                  </div>
                ) : (
                <>
                <div>
                  <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                    style={{ fontSize: "14px" }}
                  />
                  <ValidationError prefix="Name" field="name" errors={partnerState.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                </div>
                <div>
                  <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Organization *</label>
                  <input
                    type="text"
                    name="organization"
                    required
                    className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                    style={{ fontSize: "14px" }}
                  />
                  <ValidationError prefix="Organization" field="organization" errors={partnerState.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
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
                  <ValidationError prefix="Email" field="email" errors={partnerState.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                </div>
                <div>
                  <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Partnership Type *</label>
                  <select
                    name="type"
                    required
                    defaultValue=""
                    className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none appearance-none"
                    style={{ fontSize: "14px" }}
                  >
                    <option value="">Select Type</option>
                    {partnershipTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <ValidationError prefix="Type" field="type" errors={partnerState.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                </div>
                <div>
                  <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Proposal Details *</label>
                  <textarea
                    name="description"
                    required
                    rows={5}
                    placeholder="Describe your partnership proposal, objectives, and expected synergies..."
                    className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none resize-none"
                    style={{ fontSize: "14px" }}
                  />
                  <ValidationError prefix="Description" field="description" errors={partnerState.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                </div>
                <button
                  type="submit"
                  disabled={partnerState.submitting}
                  className="w-full flex items-center justify-center gap-2 bg-gold text-navy-brand py-3 hover:bg-gold-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ fontSize: "14px", fontWeight: 600 }}
                >
                  {partnerState.submitting ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                  ) : (
                    <><Handshake className="w-4 h-4" /> Submit Proposal</>
                  )}
                </button>
                </>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
