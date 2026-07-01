import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { MapPin, BedDouble, Bath, Maximize2, ArrowRight, Search, SlidersHorizontal, BadgeCheck, Star } from "lucide-react";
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

export function VerifiedProperty() {
  const [propertyItems, setPropertyItems] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeType, setActiveType] = useState("All");
  const [activeListingType, setActiveListingType] = useState("All");
  const [activeState, setActiveState] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let isMounted = true;

    fetchSheetDbProperties()
      .then((data) => {
        if (isMounted) {
          setPropertyItems(data);
          setIsLoading(false);
        }
      })
      .catch((error) => {
        console.error("Failed to load properties.", error);
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Dynamically derive unique filter options from live data using JS Sets
  const propertyTypes = useMemo(
    () => ["All", ...new Set(propertyItems.map((p) => p.type).filter(Boolean))],
    [propertyItems]
  );

  const listingTypes = useMemo(
    () => ["All", ...new Set(propertyItems.map((p) => p.listingType ?? "").filter(Boolean))],
    [propertyItems]
  );

  const states = useMemo(
    () => ["All", ...new Set(propertyItems.map((p) => p.state ?? "").filter(Boolean))],
    [propertyItems]
  );

  const filtered = useMemo(
    () =>
      propertyItems.filter((p) => {
        const matchesType = activeType === "All" || p.type === activeType;
        const matchesListing = activeListingType === "All" || p.listingType === activeListingType;
        const matchesState = activeState === "All" || p.state === activeState;
        const matchesSearch =
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.location.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesType && matchesListing && matchesState && matchesSearch;
      }),
    [propertyItems, activeType, activeListingType, activeState, searchQuery]
  );

  const formatPrice = (value: number, currency?: string) => {
    const normalizedCurrency = currency?.trim().toUpperCase();
    const symbolMap: Record<string, string> = {
      NGN: "₦",
      USD: "$",
      GBP: "£",
      EUR: "€",
      AED: "AED ",
    };
    const symbol = normalizedCurrency ? symbolMap[normalizedCurrency] : "$";
    const formatted = value.toLocaleString();
    return symbol ? `${symbol}${formatted}` : formatted;
  };

  const FilterButton = ({
    label,
    active,
    onClick,
  }: {
    label: string;
    active: boolean;
    onClick: () => void;
  }) => (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 border transition-colors whitespace-nowrap ${
        active
          ? "border-gold bg-gold/10 text-gold"
          : "border-gold/10 text-muted-foreground hover:text-foreground hover:border-gold/30"
      }`}
      style={{ fontSize: "13px", fontWeight: 500 }}
    >
      {label}
    </button>
  );

  return (
    <div>
      <SEO
        title="Buy Verified Land in Nigeria | Structured Land Investment – Verified Property by Slice Enterprises"
        description="Verified Property is Slice Enterprises' land investment division. Buy verified land and real estate in Nigeria with title verification, payment flexibility, and legal documentation. Browse available plots and submit an inquiry today."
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
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "How do I verify land in Nigeria before buying?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Verified Property (a division of Slice Enterprises) verifies every land listing before it goes live. Verification includes title document review, legal compliance checks, and property documentation audits. When you purchase through Verified Property, you receive structured documentation for your investment. This eliminates the most common risks in Nigerian land transactions."
                }
              },
              {
                "@type": "Question",
                "name": "Is land in Nigeria safe to buy?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, when purchased through a verified platform. Verified Property lists only lands that have passed a due diligence review. Each property is vetted for legal title and compliance before listing. Buyers receive full documentation and can submit inquiries directly to begin the acquisition process."
                }
              },
              {
                "@type": "Question",
                "name": "Can I buy land in Nigeria on installment payment?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Verified Property offers structured payment frameworks that include installment and phased payment options for qualifying properties. Contact us through the inquiry form to discuss payment structure options for any listing."
                }
              },
              {
                "@type": "Question",
                "name": "What types of properties are available on Verified Property?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Verified Property lists land plots, residential properties, and commercial real estate across multiple Nigerian states. Listings are filtered by type (land, apartment, commercial), location/state, and availability status (Available, Reserved, Sold)."
                }
              },
              {
                "@type": "Question",
                "name": "How do I start a land investment with Verified Property?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Browse the property listings, select a property that matches your investment goals, and click 'Submit Inquiry' or visit the contact page at https://sliceincorporated.site/contact. Our team will respond with full documentation, pricing breakdown, and next steps within 48 hours."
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
            Browse verified land and real estate listings in Nigeria. Every property on this page has been
            vetted for title integrity and legal compliance. Submit an inquiry to start your acquisition today.
          </p>
        </Reveal>
      </section>

      {/* Filters & Search */}
      <section className="bg-charcoal border-y border-gold/10">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          {/* Row 1: Property type + search */}
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-4">
            <div className="flex items-center gap-2 flex-wrap">
              <SlidersHorizontal className="w-4 h-4 text-muted-foreground mr-1 shrink-0" />
              {propertyTypes.map((type) => (
                <FilterButton
                  key={type}
                  label={type}
                  active={activeType === type}
                  onClick={() => setActiveType(type)}
                />
              ))}
            </div>
            <div className="relative w-full md:w-64 shrink-0">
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

          {/* Row 2: Listing type + State — only rendered when there are real options */}
          {(listingTypes.length > 1 || states.length > 1) && (
            <div className="flex flex-wrap gap-3 items-center pt-3 border-t border-gold/10">
              {listingTypes.length > 1 && (
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-muted-foreground" style={{ fontSize: "12px", letterSpacing: "0.08em" }}>TYPE</span>
                  {listingTypes.map((lt) => (
                    <FilterButton
                      key={lt}
                      label={lt}
                      active={activeListingType === lt}
                      onClick={() => setActiveListingType(lt)}
                    />
                  ))}
                </div>
              )}
              {states.length > 1 && (
                <div className="flex items-center gap-2 flex-wrap ml-auto">
                  <span className="text-muted-foreground" style={{ fontSize: "12px", letterSpacing: "0.08em" }}>STATE</span>
                  {states.map((s) => (
                    <FilterButton
                      key={s}
                      label={s}
                      active={activeState === s}
                      onClick={() => setActiveState(s)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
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

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="division-card bg-charcoal border border-gold/10 overflow-hidden flex flex-col h-full animate-pulse">
                  <div className="relative aspect-[16/10] bg-navy/50 shrink-0"></div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="division-card__line mb-4 bg-gold/5" />
                    <div className="h-4 bg-navy/50 rounded w-3/4 mb-4"></div>
                    <div className="h-3 bg-navy/50 rounded w-1/2 mb-6"></div>
                    <div className="mt-auto border-t border-gold/10 pt-4 flex gap-4">
                      <div className="h-3 bg-navy/50 rounded w-8"></div>
                      <div className="h-3 bg-navy/50 rounded w-8"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-20 text-center text-muted-foreground" style={{ fontSize: "14px" }}>
              No properties match your current filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
              {filtered.map((property, index) => (
                <Reveal key={property.id} delay={index * 90} className="h-full">
                  <Link
                    to={`/verified-property/${property.id}`}
                    className="group division-card bg-charcoal border border-gold/10 hover:border-gold/25 transition-all duration-300 overflow-hidden flex flex-col h-full"
                  >
                    {/* Image */}
                    <div className="relative aspect-[16/10] overflow-hidden shrink-0 bg-navy/30">
                      <ImageWithFallback
                        src={property.image}
                        srcSet={property.imageSrcSet}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        alt={property.title}
                        priority={index < 4}
                        className="division-card__bg w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />

                      {/* Status badge — top right */}
                      <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
                        <span
                          className={`px-3 py-1 border ${statusColors[property.status]}`}
                          style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.05em" }}
                        >
                          {property.status}
                        </span>
                      </div>

                      {/* Top-left badges: Premium / Verified */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                        {property.featuredLevel?.toLowerCase() === "premium" && (
                          <span className="flex items-center gap-1 px-2 py-1 bg-gold/90 text-navy-brand border border-gold/50"
                            style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em" }}>
                            <Star className="w-3 h-3" />
                            PREMIUM
                          </span>
                        )}
                        {property.verifiedStatus?.toLowerCase() === "verified" && (
                          <span className="flex items-center gap-1 px-2 py-1 bg-navy/80 text-emerald-400 border border-emerald-500/30"
                            style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "0.06em" }}>
                            <BadgeCheck className="w-3 h-3" />
                            VERIFIED
                          </span>
                        )}
                      </div>

                      {/* Price overlay */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy/80 to-transparent p-4">
                        <p className="text-gold" style={{ fontSize: "18px", fontWeight: 700 }}>
                          {formatPrice(property.price, property.currency)}
                        </p>
                      </div>
                    </div>

                    {/* Card body */}
                    <div className="p-5 flex flex-col flex-1">
                      <div className="division-card__line mb-4" />

                      {/* Listing type + ready to move chips */}
                      {(property.listingType || property.readyToMoveIn) && (
                        <div className="flex flex-wrap gap-2 mb-3">
                          {property.listingType && (
                            <span
                              className="px-2 py-0.5 border border-gold/20 text-gold/70"
                              style={{ fontSize: "11px", fontWeight: 500 }}
                            >
                              {property.listingType}
                            </span>
                          )}
                          {property.readyToMoveIn && (
                            <span
                              className="px-2 py-0.5 border border-emerald-500/30 text-emerald-400"
                              style={{ fontSize: "11px", fontWeight: 500 }}
                            >
                              Ready to Move In
                            </span>
                          )}
                        </div>
                      )}

                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-foreground mb-1" style={{ fontSize: "16px", fontWeight: 600 }}>
                          {property.title}
                        </h3>
                        <ArrowRight className="division-card__arrow w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                      </div>

                      <div className="flex items-center gap-1 text-muted-foreground mb-4">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span style={{ fontSize: "13px" }}>{property.location}</span>
                      </div>

                      <div className="flex items-center gap-4 text-muted-foreground border-t border-gold/10 pt-4 mt-auto">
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
                        {property.area && property.area > 0 && (
                          <div className="flex items-center gap-1.5">
                            <Maximize2 className="w-4 h-4" />
                            <span style={{ fontSize: "13px" }}>{property.area.toLocaleString()} sqft</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-20 bg-navy/50">
        <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="FAQ"
            title="Common Questions About Buying Land in Nigeria"
            description="Answers to the most important questions buyers ask before investing in Nigerian land and real estate."
            align="center"
          />
          <div className="mt-12 space-y-8">
            {[
              {
                q: "How do I verify land in Nigeria before buying?",
                a: "Verified Property vets every listing before it goes live. Verification includes title document review, legal compliance checks, and property documentation audits. When you purchase through us, you receive structured documentation for your investment — eliminating the most common risks in Nigerian land transactions."
              },
              {
                q: "Is it safe to buy land in Nigeria?",
                a: "Yes, when purchased through a verified platform. Every property listed on Verified Property has passed a due diligence review covering legal title and compliance. Buyers receive full documentation and are guided through the acquisition process step by step."
              },
              {
                q: "Can I buy land in Nigeria on installment payment?",
                a: "Yes. We offer structured payment frameworks including installment and phased payment options for qualifying properties. Submit an inquiry for any listing to discuss payment options with our team."
              },
              {
                q: "How do I start buying land through Verified Property?",
                a: "Browse the listings below, click on any property to view details, and submit an investment inquiry. Our team will respond within 48 hours with documentation, pricing breakdown, and next steps."
              },
              {
                q: "What states in Nigeria do you have land listings?",
                a: "Verified Property has listings across multiple Nigerian states. Use the state filter above the listings to narrow by location. New listings are added regularly — contact us to be notified when properties in your preferred location become available."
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

      {/* CTA */}
      <section className="py-16 md:py-20 bg-charcoal">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            label="READY TO INVEST?"
            title="Start Your Land Acquisition Today"
            description="Submit an inquiry for any listing and our team will walk you through verified documentation, payment options, and the complete acquisition process within 48 hours."
          />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link
              to="/contact"
              className="engineered-button engineered-button--primary inline-flex items-center gap-2 bg-gold text-navy-brand px-8 py-3 hover:bg-gold-light transition-colors"
              style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.05em" }}
            >
              Submit Inquiry
              <ArrowRight className="motion-arrow w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
