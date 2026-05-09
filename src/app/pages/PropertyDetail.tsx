import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import {
  MapPin, BedDouble, Bath, Maximize2, ArrowLeft, CheckCircle2,
  Building2, ChevronLeft, ChevronRight, Send,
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
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", message: "", paymentPlan: "",
  });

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
    return null;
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Inquiry submitted successfully. Our team will contact you within 24 hours.");
    setFormData({ name: "", email: "", phone: "", message: "", paymentPlan: "" });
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
            "floorSize": {
              "@type": "QuantitativeValue",
              "value": property.area,
              "unitCode": "FTK"
            },
            "provider": {
              "@id": "https://sliceincorporated.site/#organization"
            },
            "offers": {
              "@type": "Offer",
              "price": property.price,
              "priceCurrency": "USD",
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
              alt={property.title}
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
                  <div className="flex items-center gap-2">
                    <Maximize2 className="w-4 h-4" />
                    <span style={{ fontSize: "14px" }}>{property.area.toLocaleString()} sqft</span>
                  </div>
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
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Price Card */}
              <div className="bg-charcoal border border-gold/10 p-6 sticky top-24">
                <p className="text-muted-foreground mb-2" style={{ fontSize: "12px", letterSpacing: "0.1em" }}>LISTED PRICE</p>
                <p className="text-gold mb-6" style={{ fontSize: "28px", fontWeight: 700 }}>
                  ${property.price.toLocaleString()}
                </p>

                {property.status === "Sold" ? (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 text-center" style={{ fontSize: "14px", fontWeight: 500 }}>
                    This property has been sold
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-foreground" style={{ fontSize: "16px", fontWeight: 600 }}>Submit Inquiry</h3>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Full Name"
                      required
                      className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none"
                      style={{ fontSize: "14px" }}
                    />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Email Address"
                      required
                      className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none"
                      style={{ fontSize: "14px" }}
                    />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Phone Number"
                      className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none"
                      style={{ fontSize: "14px" }}
                    />
                    {property.paymentPlans.length > 0 && (
                      <select
                        value={formData.paymentPlan}
                        onChange={(e) => setFormData({ ...formData, paymentPlan: e.target.value })}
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
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Additional Notes"
                      rows={3}
                      className="w-full bg-navy border border-gold/10 text-foreground px-4 py-3 placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none resize-none"
                      style={{ fontSize: "14px" }}
                    />
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-gold text-navy-brand py-3 hover:bg-gold-light transition-colors"
                      style={{ fontSize: "14px", fontWeight: 600 }}
                    >
                      <Send className="w-4 h-4" />
                      Submit Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
