import { useEffect, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { useParams, Link } from "react-router";
import {
  MapPin, BedDouble, Bath, Maximize2, ArrowLeft, CheckCircle2,
  Building2, ChevronLeft, ChevronRight, Send,
  CarFront, Layers, UtensilsCrossed, Sofa, TrendingUp, Wifi,
  Droplets, Zap, ShieldCheck, Sparkles, PlayCircle, Globe,
  FileText, Calendar, Tag,
} from "lucide-react";
import { type Property, type PropertyStatus } from "../data/mock-data";
import { fetchSheetDbProperties } from "../data/sheetdb";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { SEO } from "../components/SEO";
import { toast, Toaster } from "sonner";

const statusColors: Record<PropertyStatus, string> = {
  Available: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  Reserved: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  Sold: "bg-red-500/10 text-red-400 border-red-500/30",
};

function getAvailabilityUrl(status: PropertyStatus) {
  if (status === "Available") return "https://schema.org/InStock";
  if (status === "Reserved") return "https://schema.org/LimitedAvailability";
  return "https://schema.org/SoldOut";
}

export function PropertyDetail() {
  const { id } = useParams();
  const [property, setProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentImage, setCurrentImage] = useState(0);
  const [state, handleSubmit] = useForm(import.meta.env.VITE_FORMSPREE_PROPERTY_ID || "mnjbyael");

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    fetchSheetDbProperties()
      .then((data) => {
        if (!isMounted) return;
        const match = data.find((item) => item.id === id);
        setProperty(match ?? null);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Failed to load property.", error);
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Loading property...</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-foreground mb-4" style={{ fontSize: "24px", fontWeight: 600 }}>Property Not Found</h1>
          <Link to="/verified-property" className="text-gold hover:text-gold-light transition-colors" style={{ fontSize: "14px" }}>
            Back to Listings
          </Link>
        </div>
      </div>
    );
  }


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

  return (
    <div>
      <Toaster position="top-right" theme="dark" />
      <SEO
        title={`${property.title} | Verified Property – Slice Enterprises`}
        description={property.description.slice(0, 160)}
        canonical={`/verified-property/${property.id}`}
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "RealEstateListing",
            "name": property.title,
            "description": property.description,
            "url": `https://sliceincorporated.site/verified-property/${property.id}`,
            "image": property.image,
            "numberOfRooms": property.bedrooms > 0 ? property.bedrooms : undefined,
            "floorSize": property.area && property.area > 0 ? {
              "@type": "QuantitativeValue",
              "value": property.area,
              "unitCode": "FTK"
            } : undefined,
            "provider": {
              "@id": "https://sliceincorporated.site/#organization"
            },
            "offers": {
              "@type": "Offer",
              "price": property.price,
              "priceCurrency": property.currency || "USD",
              "availability": getAvailabilityUrl(property.status),
              "url": `https://sliceincorporated.site/verified-property/${property.id}`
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
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": property.title,
                "item": `https://sliceincorporated.site/verified-property/${property.id}`
              }
            ]
          }
        ]}
      />

      {/* Breadcrumb */}
      <section className="bg-charcoal border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to="/verified-property"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            style={{ fontSize: "13px" }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Listings
          </Link>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="relative aspect-[16/7] overflow-hidden">
            <ImageWithFallback
              src={property.images[currentImage]}
              srcSet={property.imagesSrcSet?.[currentImage]}
              sizes="(max-width: 1200px) 100vw, 1200px"
              alt={`${property.title} - Image ${currentImage + 1}`}
              priority={true}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4">
              <span
                className={`px-4 py-1.5 border ${statusColors[property.status]}`}
                style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.05em" }}
              >
                {property.status}
              </span>
            </div>
            {property.images.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImage((prev) => (prev - 1 + property.images.length) % property.images.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-navy/80 text-foreground hover:bg-navy transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setCurrentImage((prev) => (prev + 1) % property.images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-navy/80 text-foreground hover:bg-navy transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {property.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`w-2 h-2 transition-colors ${
                    idx === currentImage ? "bg-gold" : "bg-foreground/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">
              {/* Header */}
              <div>
                <div className="flex items-center gap-2 text-muted-foreground mb-3">
                  <Building2 className="w-4 h-4" />
                  <span style={{ fontSize: "13px", fontWeight: 500 }}>{property.type}</span>
                </div>
                <h1 className="text-foreground mb-3" style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 700 }}>
                  {property.title}
                </h1>
                <div className="flex items-center gap-1 text-muted-foreground mb-6">
                  <MapPin className="w-4 h-4" />
                  <span style={{ fontSize: "14px" }}>{property.location}</span>
                </div>
                <div className="flex items-center gap-6 text-muted-foreground">
                  {property.bedrooms > 0 && (
                    <div className="flex items-center gap-2">
                      <BedDouble className="w-4 h-4" />
                      <span style={{ fontSize: "14px" }}>{property.bedrooms} Bedrooms</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Bath className="w-4 h-4" />
                    <span style={{ fontSize: "14px" }}>{property.bathrooms} Bathrooms</span>
                  </div>
                  {property.area && property.area > 0 && (
                    <div className="flex items-center gap-2">
                      <Maximize2 className="w-4 h-4" />
                      <span style={{ fontSize: "14px" }}>{property.area.toLocaleString()} sqft</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Overview */}
              <div>
                <h2 className="text-foreground mb-4" style={{ fontSize: "18px", fontWeight: 600 }}>Overview</h2>
                <div className="w-12 h-0.5 bg-gold mb-6" />
                <p className="text-muted-foreground" style={{ fontSize: "15px", lineHeight: "1.8" }}>
                  {property.description}
                </p>
              </div>

              {/* Investment Summary */}
              <div>
                <h2 className="text-foreground mb-4" style={{ fontSize: "18px", fontWeight: 600 }}>Investment Highlights</h2>
                <div className="w-12 h-0.5 bg-gold mb-6" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {property.investmentHighlights.map((highlight) => (
                    <div key={highlight} className="flex items-start gap-3 bg-charcoal border border-gold/10 p-4">
                      <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span className="text-muted-foreground" style={{ fontSize: "14px" }}>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Plans */}
              {property.paymentPlans.length > 0 && (
                <div>
                  <h2 className="text-foreground mb-4" style={{ fontSize: "18px", fontWeight: 600 }}>Payment Options</h2>
                  <div className="w-12 h-0.5 bg-gold mb-6" />
                  <div className="space-y-4">
                    {property.paymentPlans.map((plan) => (
                      <div key={plan.name} className="bg-charcoal border border-gold/10 p-6">
                        <h3 className="text-foreground mb-1" style={{ fontSize: "16px", fontWeight: 600 }}>{plan.name}</h3>
                        <p className="text-muted-foreground mb-4" style={{ fontSize: "13px" }}>{plan.description}</p>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-muted-foreground mb-1" style={{ fontSize: "12px", letterSpacing: "0.05em" }}>DOWN PAYMENT</p>
                            <p className="text-gold" style={{ fontSize: "16px", fontWeight: 600 }}>{plan.downPayment}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground mb-1" style={{ fontSize: "12px", letterSpacing: "0.05em" }}>INSTALLMENT</p>
                            <p className="text-foreground" style={{ fontSize: "16px", fontWeight: 600 }}>{plan.monthlyPayment}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Property Specs Grid */}
              {(() => {
                const specs = [
                  property.toilets ? { label: "Toilets", value: String(property.toilets) } : null,
                  property.parkingSpaces ? { label: "Parking", value: String(property.parkingSpaces) + " spaces" } : null,
                  property.kitchens ? { label: "Kitchens", value: String(property.kitchens) } : null,
                  property.livingRooms ? { label: "Living Rooms", value: String(property.livingRooms) } : null,
                  property.numberOfFloors ? { label: "Floors", value: String(property.numberOfFloors) } : null,
                  property.yearBuilt ? { label: "Year Built", value: String(property.yearBuilt) } : null,
                  property.furnishing ? { label: "Furnishing", value: property.furnishing } : null,
                  property.condition ? { label: "Condition", value: property.condition } : null,
                  property.flooring ? { label: "Flooring", value: property.flooring } : null,
                  property.parkingType ? { label: "Parking Type", value: property.parkingType } : null,
                  property.viewType ? { label: "View", value: property.viewType } : null,
                  property.titleDocument ? { label: "Title", value: property.titleDocument } : null,
                  property.landSize ? { label: "Land Size", value: `${property.landSize} ${property.landUnit || ""}`.trim() } : null,
                  property.numberOfPlots ? { label: "Plots", value: String(property.numberOfPlots) } : null,
                  property.developmentStage ? { label: "Dev. Stage", value: property.developmentStage } : null,
                ].filter(Boolean) as { label: string; value: string }[];
                if (specs.length === 0) return null;
                return (
                  <div>
                    <h2 className="text-foreground mb-4" style={{ fontSize: "18px", fontWeight: 600 }}>Property Specifications</h2>
                    <div className="w-12 h-0.5 bg-gold mb-6" />
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {specs.map((spec) => (
                        <div key={spec.label} className="bg-charcoal border border-gold/10 p-4">
                          <p className="text-muted-foreground mb-1" style={{ fontSize: "11px", letterSpacing: "0.08em" }}>{spec.label.toUpperCase()}</p>
                          <p className="text-foreground" style={{ fontSize: "14px", fontWeight: 600 }}>{spec.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* Amenities & Infrastructure */}
              {(() => {
                const groups = [
                  { label: "Amenities", icon: <Sparkles className="w-4 h-4" />, items: property.amenities ?? [] },
                  { label: "Security", icon: <ShieldCheck className="w-4 h-4" />, items: property.security ?? [] },
                  { label: "Power Supply", icon: <Zap className="w-4 h-4" />, items: property.powerSupply ?? [] },
                  { label: "Water Supply", icon: <Droplets className="w-4 h-4" />, items: property.waterSupply ?? [] },
                  { label: "Internet", icon: <Wifi className="w-4 h-4" />, items: property.internetConnectivity ?? [] },
                ].filter((g) => g.items.length > 0);
                if (groups.length === 0) return null;
                return (
                  <div>
                    <h2 className="text-foreground mb-4" style={{ fontSize: "18px", fontWeight: 600 }}>Amenities &amp; Infrastructure</h2>
                    <div className="w-12 h-0.5 bg-gold mb-6" />
                    <div className="space-y-5">
                      {groups.map((g) => (
                        <div key={g.label}>
                          <div className="flex items-center gap-2 text-muted-foreground mb-2">
                            {g.icon}
                            <span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em" }}>{g.label.toUpperCase()}</span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {g.items.map((item) => (
                              <span key={item} className="px-3 py-1.5 bg-charcoal border border-gold/10 text-muted-foreground"
                                style={{ fontSize: "13px" }}>{item}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* Investment Metrics */}
              {(property.roiEstimate || property.rentalYield || property.capitalAppreciation) && (
                <div>
                  <h2 className="text-foreground mb-4" style={{ fontSize: "18px", fontWeight: 600 }}>Investment Metrics</h2>
                  <div className="w-12 h-0.5 bg-gold mb-6" />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    {property.roiEstimate && (
                      <div className="bg-charcoal border border-gold/10 p-5 text-center">
                        <TrendingUp className="w-5 h-5 text-gold mx-auto mb-2" />
                        <p className="text-gold" style={{ fontSize: "20px", fontWeight: 700 }}>{property.roiEstimate}</p>
                        <p className="text-muted-foreground mt-1" style={{ fontSize: "12px", letterSpacing: "0.06em" }}>ROI ESTIMATE</p>
                      </div>
                    )}
                    {property.rentalYield && (
                      <div className="bg-charcoal border border-gold/10 p-5 text-center">
                        <Tag className="w-5 h-5 text-gold mx-auto mb-2" />
                        <p className="text-gold" style={{ fontSize: "20px", fontWeight: 700 }}>{property.rentalYield}</p>
                        <p className="text-muted-foreground mt-1" style={{ fontSize: "12px", letterSpacing: "0.06em" }}>RENTAL YIELD</p>
                      </div>
                    )}
                    {property.capitalAppreciation && (
                      <div className="bg-charcoal border border-gold/10 p-5 text-center">
                        <Calendar className="w-5 h-5 text-gold mx-auto mb-2" />
                        <p className="text-gold" style={{ fontSize: "16px", fontWeight: 700 }}>{property.capitalAppreciation}</p>
                        <p className="text-muted-foreground mt-1" style={{ fontSize: "12px", letterSpacing: "0.06em" }}>CAPITAL APPRECIATION</p>
                      </div>
                    )}
                  </div>
                  {property.investmentHighlights.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {property.investmentHighlights.map((highlight) => (
                        <div key={highlight} className="flex items-start gap-3 bg-charcoal border border-gold/10 p-4">
                          <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                          <span className="text-muted-foreground" style={{ fontSize: "14px" }}>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Media — YouTube + Virtual Tour + Maps */}
              {(property.youtubeLink || property.virtualTourLink || property.googleMapsLink) && (
                <div>
                  <h2 className="text-foreground mb-4" style={{ fontSize: "18px", fontWeight: 600 }}>Media &amp; Location</h2>
                  <div className="w-12 h-0.5 bg-gold mb-6" />
                  <div className="space-y-4">
                    {property.youtubeLink && (() => {
                      const ytId = property.youtubeLink.match(/(?:v=|youtu\.be\/)([^&?/]+)/)?.[1];
                      return ytId ? (
                        <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                          <iframe
                            src={`https://www.youtube.com/embed/${ytId}`}
                            title="Property Video Tour"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute inset-0 w-full h-full border border-gold/10"
                          />
                        </div>
                      ) : null;
                    })()}
                    <div className="flex flex-wrap gap-3">
                      {property.virtualTourLink && (
                        <a href={property.virtualTourLink} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 border border-gold/20 text-gold hover:bg-gold/10 transition-colors"
                          style={{ fontSize: "13px", fontWeight: 500 }}>
                          <PlayCircle className="w-4 h-4" />
                          360° Virtual Tour
                        </a>
                      )}
                      {property.googleMapsLink && (
                        <a href={property.googleMapsLink} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 border border-gold/20 text-muted-foreground hover:text-foreground hover:border-gold/40 transition-colors"
                          style={{ fontSize: "13px", fontWeight: 500 }}>
                          <Globe className="w-4 h-4" />
                          View on Google Maps
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Price Card */}
              <div className="bg-charcoal border border-gold/10 p-6">
                <p className="text-muted-foreground mb-2" style={{ fontSize: "12px", letterSpacing: "0.1em" }}>LISTED PRICE</p>
                <p className="text-gold mb-6" style={{ fontSize: "28px", fontWeight: 700 }}>
                  {formatPrice(property.price, property.currency)}
                </p>

                {property.status === "Sold" ? (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 text-center" style={{ fontSize: "14px", fontWeight: 500 }}>
                    This property has been sold
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-foreground" style={{ fontSize: "16px", fontWeight: 600 }}>Submit Inquiry</h3>
                    {state.succeeded ? (
                      <div className="bg-gold/10 border border-gold/20 p-6 text-center">
                        <CheckCircle2 className="w-8 h-8 text-gold mx-auto mb-3" />
                        <p className="text-foreground" style={{ fontSize: "14px", fontWeight: 600 }}>Inquiry Submitted</p>
                        <p className="text-muted-foreground mt-1" style={{ fontSize: "12px" }}>Our team will contact you within 24 hours.</p>
                      </div>
                    ) : (
                      <>
                        <input type="hidden" name="property_id" value={property.id} />
                        <input type="hidden" name="property_title" value={property.title} />
                        <input
                          type="text"
                          name="name"
                          placeholder="Full Name"
                          required
                          className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none"
                          style={{ fontSize: "14px" }}
                        />
                        <ValidationError prefix="Name" field="name" errors={state.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                        <input
                          type="email"
                          name="email"
                          placeholder="Email Address"
                          required
                          className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none"
                          style={{ fontSize: "14px" }}
                        />
                        <ValidationError prefix="Email" field="email" errors={state.errors} className="text-destructive mt-1" style={{ fontSize: "12px" }} />
                        <input
                          type="tel"
                          name="phone"
                          placeholder="Phone Number"
                          className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none"
                          style={{ fontSize: "14px" }}
                        />
                        {property.paymentPlans.length > 0 && (
                          <select
                            name="paymentPlan"
                            className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 focus:border-gold/30 focus:outline-none appearance-none"
                            style={{ fontSize: "14px" }}
                          >
                            <option value="">Select Payment Plan</option>
                            {property.paymentPlans.map((plan) => (
                              <option key={plan.name} value={plan.name}>{plan.name}</option>
                            ))}
                          </select>
                        )}
                        <textarea
                          name="message"
                          placeholder="Additional Notes"
                          rows={3}
                          className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none resize-none"
                          style={{ fontSize: "14px" }}
                        />
                        <button
                          type="submit"
                          disabled={state.submitting}
                          className="w-full flex items-center justify-center gap-2 bg-gold text-navy-brand py-3 hover:bg-gold-light transition-colors disabled:opacity-50"
                          style={{ fontSize: "14px", fontWeight: 600 }}
                        >
                          {state.submitting ? (
                            <>Processing...</>
                          ) : (
                            <>
                              <Send className="w-4 h-4" />
                              Submit Inquiry
                            </>
                          )}
                        </button>
                      </>
                    )}
                  </form>
                )}
              </div>

              {/* Financial Details */}
              {(property.serviceCharge || property.legalFee || property.agencyFee) && (
                <div className="bg-charcoal border border-gold/10 p-6">
                  <p className="text-muted-foreground mb-4" style={{ fontSize: "12px", letterSpacing: "0.1em" }}>FINANCIAL DETAILS</p>
                  <div className="space-y-3">
                    {property.serviceCharge && (
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground" style={{ fontSize: "13px" }}>Service Charge</span>
                        <span className="text-foreground" style={{ fontSize: "13px", fontWeight: 600 }}>{property.serviceCharge}/yr</span>
                      </div>
                    )}
                    {property.legalFee && (
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground" style={{ fontSize: "13px" }}>Legal Fee</span>
                        <span className="text-foreground" style={{ fontSize: "13px", fontWeight: 600 }}>{property.legalFee}</span>
                      </div>
                    )}
                    {property.agencyFee && (
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground" style={{ fontSize: "13px" }}>Agency Fee</span>
                        <span className="text-foreground" style={{ fontSize: "13px", fontWeight: 600 }}>{property.agencyFee}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Target Buyer Tags */}
              {property.targetBuyer && property.targetBuyer.length > 0 && (
                <div className="bg-charcoal border border-gold/10 p-6">
                  <p className="text-muted-foreground mb-4" style={{ fontSize: "12px", letterSpacing: "0.1em" }}>IDEAL FOR</p>
                  <div className="flex flex-wrap gap-2">
                    {property.targetBuyer.map((buyer) => (
                      <span key={buyer}
                        className="px-3 py-1.5 border border-gold/20 text-gold/80"
                        style={{ fontSize: "12px", fontWeight: 500 }}>
                        {buyer}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
