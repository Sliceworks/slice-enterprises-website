import { useState } from "react";
import { Link } from "react-router";
import { MapPin, BedDouble, Bath, Maximize2, ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { properties, IMAGES, type PropertyStatus } from "../data/mock-data";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const statusColors: Record<PropertyStatus, string> = {
  Available: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  Reserved: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  Sold: "bg-red-500/10 text-red-400 border-red-500/30",
};

const propertyTypes = ["All", "Apartment", "Villa", "Commercial", "Penthouse"];

export function VerifiedProperty() {
  const [activeType, setActiveType] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = properties.filter((p) => {
    const matchesType = activeType === "All" || p.type === activeType;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={IMAGES.apartment}
            alt="Verified Property"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/70 to-navy" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Verified
            <span className="text-gold"> Property</span>
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl" style={{ fontSize: "16px", lineHeight: "1.8" }}>
            Verified land opportunities with clear documentation and guided acquisition.
            Properties are reviewed for legitimacy and developer credibility before engagement.
          </p>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="bg-charcoal border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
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
        </div>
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
            {filtered.map((property) => (
              <Link
                key={property.id}
                to={`/verified-property/${property.id}`}
                className="group bg-charcoal border border-gold/10 hover:border-gold/25 transition-all duration-300 overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ImageWithFallback
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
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
                  <h3 className="text-foreground mb-1" style={{ fontSize: "16px", fontWeight: 600 }}>
                    {property.title}
                  </h3>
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
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            label="INQUIRY"
            title="Request Property Details"
            description="Request verified property details through our direct line. Support from first inquiry through allocation and next steps."
          />
          <a
            href="https://wa.me/2347061455170?text=Hello%2C%20I%E2%80%99d%20like%20to%20request%20property%20details%20from%20Slice%20Enterprises."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-10 bg-gold text-navy px-8 py-3 hover:bg-gold-light transition-colors"
            style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.05em" }}
          >
            Contact via Direct Line
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
