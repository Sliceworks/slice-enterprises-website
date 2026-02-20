import { useState } from "react";
import {
  Mail, Phone, MapPin, Send, Building2, Globe, Music,
  BookOpen, Handshake, ArrowRight,
} from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { toast, Toaster } from "sonner";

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
  const [contactForm, setContactForm] = useState({
    name: "", email: "", phone: "", branch: "", subject: "", message: "",
  });
  const [partnerForm, setPartnerForm] = useState({
    name: "", organization: "", email: "", type: "", description: "",
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const branchLabel = branchOptions.find(b => b.value === contactForm.branch)?.label || "General";
    toast.success(`Inquiry routed to ${branchLabel}. We'll respond within 24-48 hours.`);
    setContactForm({ name: "", email: "", phone: "", branch: "", subject: "", message: "" });
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Partnership proposal received. Our strategic team will review and respond.");
    setPartnerForm({ name: "", organization: "", email: "", type: "", description: "" });
  };

  return (
    <div>
      <Toaster position="top-right" theme="dark" />

      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p
            className="text-gold tracking-widest mb-4"
            style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.3em" }}
          >
            CONTACT
          </p>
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
                      <p className="text-foreground" style={{ fontSize: "14px" }}>info@sliceenterprises.site</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-gold mt-1 shrink-0" />
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: "12px", letterSpacing: "0.05em" }}>PHONE</p>
                      <p className="text-foreground" style={{ fontSize: "14px" }}>+1 (800) SLICE-01</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-gold mt-1 shrink-0" />
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: "12px", letterSpacing: "0.05em" }}>OFFICE</p>
                      <p className="text-foreground" style={{ fontSize: "14px" }}>
                        Slice Enterprises HQ<br />
                        Enterprise District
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
                    { name: "Verified Property", email: "property@sliceenterprises.site" },
                    { name: "Vision Web Builders", email: "tech@sliceenterprises.site" },
                    { name: "The Kreative's Hub", email: "media@sliceenterprises.site" },
                    { name: "The Rules Podcast", email: "podcast@sliceenterprises.site" },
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
                  {/* Branch Selection */}
                  <div>
                    <label className="block text-muted-foreground mb-3" style={{ fontSize: "13px", fontWeight: 500 }}>
                      Route To *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {branchOptions.map((branch) => (
                        <button
                          key={branch.value}
                          type="button"
                          onClick={() => setContactForm({ ...contactForm, branch: branch.value })}
                          className={`flex items-center gap-2 px-4 py-3 border transition-colors text-left ${
                            contactForm.branch === branch.value
                              ? "border-gold bg-gold/10 text-gold"
                              : "border-gold/10 text-muted-foreground hover:text-foreground hover:border-gold/30"
                          }`}
                          style={{ fontSize: "13px", fontWeight: 500 }}
                        >
                          {branch.icon}
                          <span className="truncate">{branch.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Full Name *</label>
                      <input
                        type="text"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        required
                        className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                        style={{ fontSize: "14px" }}
                      />
                    </div>
                    <div>
                      <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Email *</label>
                      <input
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        required
                        className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                        style={{ fontSize: "14px" }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Phone</label>
                      <input
                        type="tel"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                        style={{ fontSize: "14px" }}
                      />
                    </div>
                    <div>
                      <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Subject *</label>
                      <input
                        type="text"
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        required
                        className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                        style={{ fontSize: "14px" }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Message *</label>
                    <textarea
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      required
                      rows={5}
                      className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none resize-none"
                      style={{ fontSize: "14px" }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex items-center gap-2 bg-gold text-navy px-10 py-3 hover:bg-gold-light transition-colors"
                    style={{ fontSize: "14px", fontWeight: 600 }}
                  >
                    <Send className="w-4 h-4" />
                    Submit Inquiry
                  </button>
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
                description="Slice Enterprises actively seeks institutional partnerships that align with our operational standards, strategic vision, and growth trajectory."
                align="left"
              />

              <div className="mt-10 space-y-6">
                {[
                  { title: "Strategic Collaborations", desc: "Joint ventures and operational partnerships with established enterprises." },
                  { title: "Developer Partnerships", desc: "Technology partnerships for infrastructure development and integration projects." },
                  { title: "Institutional Alliances", desc: "Long-term strategic alliances with institutional entities and organizations." },
                  { title: "Investment Inquiries", desc: "Structured investment opportunities across our division portfolio." },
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
                <div>
                  <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Name *</label>
                  <input
                    type="text"
                    value={partnerForm.name}
                    onChange={(e) => setPartnerForm({ ...partnerForm, name: e.target.value })}
                    required
                    className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                    style={{ fontSize: "14px" }}
                  />
                </div>
                <div>
                  <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Organization *</label>
                  <input
                    type="text"
                    value={partnerForm.organization}
                    onChange={(e) => setPartnerForm({ ...partnerForm, organization: e.target.value })}
                    required
                    className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                    style={{ fontSize: "14px" }}
                  />
                </div>
                <div>
                  <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Email *</label>
                  <input
                    type="email"
                    value={partnerForm.email}
                    onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })}
                    required
                    className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                    style={{ fontSize: "14px" }}
                  />
                </div>
                <div>
                  <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Partnership Type *</label>
                  <select
                    value={partnerForm.type}
                    onChange={(e) => setPartnerForm({ ...partnerForm, type: e.target.value })}
                    required
                    className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none appearance-none"
                    style={{ fontSize: "14px" }}
                  >
                    <option value="">Select Type</option>
                    {partnershipTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Proposal Details *</label>
                  <textarea
                    value={partnerForm.description}
                    onChange={(e) => setPartnerForm({ ...partnerForm, description: e.target.value })}
                    required
                    rows={5}
                    placeholder="Describe your partnership proposal, objectives, and expected synergies..."
                    className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none resize-none"
                    style={{ fontSize: "14px" }}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-gold text-navy py-3 hover:bg-gold-light transition-colors"
                  style={{ fontSize: "14px", fontWeight: 600 }}
                >
                  <Handshake className="w-4 h-4" />
                  Submit Proposal
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
