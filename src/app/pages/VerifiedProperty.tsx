import { useEffect, useState } from "react";
import { Link } from "react-router";
import { MapPin, BedDouble, Bath, Maximize2, ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { SEO } from "../components/SEO";
import { IMAGES, type Property, type PropertyStatus } from "../data/mock-data";
import { fetchSheetDbProperties } from "../data/sheetdb";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Reveal } from "../components/Reveal";

const statusColors: Record<PropertyStatus, string> = {
  Available: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  Reserved: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  Sold: "bg-red-500/10 text-red-400 border-red-500/30",
};

const propertyTypes = ["All", "Apartment", "Villa", "Commercial", "Penthouse"];

export function VerifiedProperty() {
  const [propertyItems, setPropertyItems] = useState<Property[]>([]);
  const [activeType, setActiveType] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let isMounted = true;

    fetchSheetDbProperties()
      .then((data) => {
        if (isMounted) {
          setPropertyItems(data);
        }
      })
      .catch((error) => {
        console.error("Failed to load properties.", error);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const filtered = propertyItems.filter((p) => {
    const matchesType = activeType === "All" || p.type === activeType;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div>
      <SEO
        title="Structured Land Investment Firm | Verified Property – Slice Enterprises"
        description="Verified Property is a structured land investment firm specializing in land acquisition, property investment partnerships, real estate asset structuring, and long-term portfolio development under institutional governance."
        canonical="/verified-property"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "Verified Property Listings",
            "url": "https://sliceincorporated.site/verified-property",
            "isPartOf": {
              "@id": "https://sliceincorporated.site/#website"
            },
            "about": {
              "@id": "https://sliceincorporated.site/#organization"
            },
            "mainEntity": {
              "@type": "ItemList",
                "itemListElement": propertyItems.map((property, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "url": `https://sliceincorporated.site/verified-property/${property.id}`,
                "name": property.title
              }))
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
                "name": "Verified Property",
                "item": "https://sliceincorporated.site/verified-property"
              }
            ]
          }
        ]}
      />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={IMAGES.apartment}
            alt="Verified Property — structured land investment and real estate acquisition under enterprise governance"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/70 to-navy" />
        </div>
        <Reveal className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" delay={60}>
          <p
            className="text-gold tracking-widest mb-4"
            style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.3em" }}
          >
            VERIFIED PROPERTY
          </p>
          <h1
            className="text-foreground max-w-3xl"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.2 }}
          >
            Structured Land & Real Estate
            <span className="text-gold"> Investment</span>
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl" style={{ fontSize: "16px", lineHeight: "1.8" }}>
            A land acquisition investment company offering off-market land acquisition, strategic land
            development investment, and structured payment frameworks — engineered for strategic investors,
            developers, and institutional partners.
          </p>
        </Reveal>
      </section>

      {/* Filters & Search */}
      <section className="bg-charcoal border-y border-gold/10">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex items-center gap-2 flex-wrap">
              <SlidersHorizontal className="w-4 h-4 text-muted-foreground mr-1" />
              {propertyTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setActiveType(type)}
                  className={`px-4 py-2 border transition-colors ${
                    activeType === type
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-gold/10 text-muted-foreground hover:text-foreground hover:border-gold/30"
                  }`}
                  style={{ fontSize: "13px", fontWeight: 500 }}
                >
                  {type}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search listings..."
                className="w-full bg-navy border border-gold/10 text-foreground pl-10 pr-4 py-2.5 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none"
                style={{ fontSize: "13px" }}
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Listings */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <p className="text-muted-foreground" style={{ fontSize: "14px" }}>
              {filtered.length} {filtered.length === 1 ? "property" : "properties"} found
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property, index) => (
              <Reveal key={property.id} delay={index * 90}>
                <Link
                key={property.id}
                to={`/verified-property/${property.id}`}
                className="group division-card bg-charcoal border border-gold/10 hover:border-gold/25 transition-all duration-300 overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ImageWithFallback
                    src={property.image}
                    alt={property.title}
                    className="division-card__bg w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 right-3">
                    <span
                      className={`px-3 py-1 border ${statusColors[property.status]}`}
                      style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.05em" }}
                    >
                      {property.status}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy/80 to-transparent p-4">
                    <p className="text-gold" style={{ fontSize: "18px", fontWeight: 700 }}>
                      ${property.price.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="p-5">
                  <div className="division-card__line mb-4" />
                  <div className="flex items-start justify-between gap-3">
                  <h3 className="text-foreground mb-1" style={{ fontSize: "16px", fontWeight: 600 }}>
                    {property.title}
                  </h3>
                  <ArrowRight className="division-card__arrow w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground mb-4">
                    <MapPin className="w-3.5 h-3.5" />
                    <span style={{ fontSize: "13px" }}>{property.location}</span>
                  </div>
                  <div className="flex items-center gap-4 text-muted-foreground border-t border-gold/10 pt-4">
                    {property.bedrooms > 0 && (
                      <div className="flex items-center gap-1.5">
                        <BedDouble className="w-4 h-4" />
                        <span style={{ fontSize: "13px" }}>{property.bedrooms}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5">
                      <Bath className="w-4 h-4" />
                      <span style={{ fontSize: "13px" }}>{property.bathrooms}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Maximize2 className="w-4 h-4" />
                      <span style={{ fontSize: "13px" }}>{property.area.toLocaleString()} sqft</span>
                    </div>
                  </div>
                </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-charcoal">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            label="INVESTMENT INQUIRY"
            title="Begin Strategic Acquisition"
            description="Submit an investment inquiry to start the structured land acquisition process. Our team will guide you through property investment partnership options, asset allocation, and secure documentation."
          />
          <Link
            to="/contact"
            className="engineered-button engineered-button--primary inline-flex items-center gap-2 mt-10 bg-gold text-navy-brand px-8 py-3 hover:bg-gold-light transition-colors"
            style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.05em" }}
          >
            Submit Inquiry
            <ArrowRight className="motion-arrow w-4 h-4" />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
