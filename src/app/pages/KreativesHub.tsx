import { useState } from "react";
import {
  Music, Star, Search, Mic, Sliders, Headphones,
  Building2, FileText, Film, Camera, ArrowRight, Send, Sparkles,
} from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { kreativeServices, portfolioItems, IMAGES } from "../data/mock-data";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { toast, Toaster } from "sonner";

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

export function KreativesHub() {
  const [requestForm, setRequestForm] = useState({
    name: "", email: "", service: "", description: "",
  });
  const [dreamersForm, setDreamersForm] = useState({
    name: "", email: "", age: "", interest: "", message: "",
  });

  const handleProjectRequest = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Project request submitted. Our creative team will reach out within 48 hours.");
    setRequestForm({ name: "", email: "", service: "", description: "" });
  };

  const handleDreamersRequest = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Young Dreamers access request submitted. We'll review and respond shortly.");
    setDreamersForm({ name: "", email: "", age: "", interest: "", message: "" });
  };

  return (
    <div>
      <Toaster position="top-right" theme="dark" />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={IMAGES.studio}
            alt="The Kreative's Hub"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/70 to-navy" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p
            className="text-gold tracking-widest mb-4"
            style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.3em" }}
          >
            THE KREATIVE'S HUB
          </p>
          <h1
            className="text-foreground max-w-3xl"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.2 }}
          >
            Media Production &
            <span className="text-gold"> Creative Services</span>
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl" style={{ fontSize: "16px", lineHeight: "1.8" }}>
            Kreative Hub delivers structured media solutions across music production, visual storytelling, and  
            audio engineering — supporting artists, brands, and long-form content platforms.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="SERVICES"
            title="Creative Capabilities"
            description="Comprehensive production, branding, and media execution services delivered with operational structure and measurable standards."
          />

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {kreativeServices.map((service) => (
              <div
                key={service.title}
                className="bg-charcoal border border-gold/10 p-6 hover:border-gold/25 transition-all duration-300 group"
              >
                <div className="p-2.5 bg-gold/10 text-gold w-fit mb-4 group-hover:bg-gold/20 transition-colors">
                  {serviceIcons[service.icon]}
                </div>
                <h3 className="text-foreground mb-2" style={{ fontSize: "15px", fontWeight: 600 }}>
                  {service.title}
                </h3>
                <p className="text-muted-foreground" style={{ fontSize: "13px", lineHeight: "1.6" }}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="PORTFOLIO"
            title="Selected Work"
            description="A curated selection of recent productions across music, film, photography, and audio engineering."
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolioItems.map((item) => (
              <div
                key={item.id}
                className="group relative overflow-hidden bg-navy border border-gold/10"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-gold mb-1" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em" }}>
                    {item.category.toUpperCase()}
                  </p>
                  <h3 className="text-foreground mb-2" style={{ fontSize: "18px", fontWeight: 600 }}>
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground" style={{ fontSize: "13px" }}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Production Capabilities */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={IMAGES.filmProduction}
                  alt="Production capabilities"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 border-b-2 border-r-2 border-gold/30" />
            </div>
            <div>
              <SectionHeading
                label="INFRASTRUCTURE"
                title="Production Capabilities"
                description="Our production infrastructure supports projects from concept to completion, backed by industry-standard equipment and experienced professionals."
                align="left"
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
            </div>
          </div>
        </div>
      </section>

      {/* Young Dreamers */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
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
                className="text-foreground mb-4"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 600, lineHeight: 1.2 }}
              >
                Nurturing the Next Generation of Creatives
              </h2>
              <div className="w-12 h-0.5 bg-gold mb-6" />
              <p className="text-muted-foreground mb-8" style={{ fontSize: "15px", lineHeight: "1.8" }}>
                Young Dreamers is our dedicated development program for emerging young talent. We provide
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
            </div>

            {/* Access Request Form */}
            <div className="bg-navy border border-gold/10 p-8">
              <h3 className="text-foreground mb-6" style={{ fontSize: "18px", fontWeight: 600 }}>
                Request Program Access
              </h3>
              <form onSubmit={handleDreamersRequest} className="space-y-4">
                <input
                  type="text"
                  value={dreamersForm.name}
                  onChange={(e) => setDreamersForm({ ...dreamersForm, name: e.target.value })}
                  placeholder="Full Name"
                  required
                  className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none"
                  style={{ fontSize: "14px" }}
                />
                <input
                  type="email"
                  value={dreamersForm.email}
                  onChange={(e) => setDreamersForm({ ...dreamersForm, email: e.target.value })}
                  placeholder="Email Address"
                  required
                  className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none"
                  style={{ fontSize: "14px" }}
                />
                <input
                  type="text"
                  value={dreamersForm.age}
                  onChange={(e) => setDreamersForm({ ...dreamersForm, age: e.target.value })}
                  placeholder="Age"
                  required
                  className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none"
                  style={{ fontSize: "14px" }}
                />
                <select
                  value={dreamersForm.interest}
                  onChange={(e) => setDreamersForm({ ...dreamersForm, interest: e.target.value })}
                  required
                  className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none appearance-none"
                  style={{ fontSize: "14px" }}
                >
                  <option value="">Area of Interest</option>
                  <option value="music">Music Production</option>
                  <option value="film">Film & Video</option>
                  <option value="photography">Photography</option>
                  <option value="performing">Performing Arts</option>
                  <option value="writing">Writing & Script</option>
                </select>
                <textarea
                  value={dreamersForm.message}
                  onChange={(e) => setDreamersForm({ ...dreamersForm, message: e.target.value })}
                  placeholder="Tell us about your creative goals..."
                  rows={4}
                  className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none resize-none"
                  style={{ fontSize: "14px" }}
                />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-gold text-navy-brand py-3 hover:bg-gold-light transition-colors"
                  style={{ fontSize: "14px", fontWeight: 600 }}
                >
                  Submit Access Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Project Request */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="START A PROJECT"
            title="Submit a Project Request"
            description="Tell us about your creative project and our production team will prepare a tailored proposal."
          />

          <form onSubmit={handleProjectRequest} className="mt-12 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Name *</label>
                <input
                  type="text"
                  value={requestForm.name}
                  onChange={(e) => setRequestForm({ ...requestForm, name: e.target.value })}
                  required
                  className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                  style={{ fontSize: "14px" }}
                />
              </div>
              <div>
                <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Email *</label>
                <input
                  type="email"
                  value={requestForm.email}
                  onChange={(e) => setRequestForm({ ...requestForm, email: e.target.value })}
                  required
                  className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none"
                  style={{ fontSize: "14px" }}
                />
              </div>
            </div>
            <div>
              <label className="block text-muted-foreground mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Service Required *</label>
              <select
                value={requestForm.service}
                onChange={(e) => setRequestForm({ ...requestForm, service: e.target.value })}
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
                value={requestForm.description}
                onChange={(e) => setRequestForm({ ...requestForm, description: e.target.value })}
                required
                rows={5}
                placeholder="Describe your project, timeline, and any specific requirements..."
                className="w-full bg-charcoal border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none resize-none"
                style={{ fontSize: "14px" }}
              />
            </div>
            <button
              type="submit"
              className="flex items-center gap-2 bg-gold text-navy-brand px-10 py-3 hover:bg-gold-light transition-colors"
              style={{ fontSize: "14px", fontWeight: 600 }}
            >
              <Send className="w-4 h-4" />
              Submit Request
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
