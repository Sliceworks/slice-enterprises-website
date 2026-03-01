import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { SEO } from "../components/SEO";

export function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <SEO
        title="Page Not Found | Slice Enterprises"
        description="The page you're looking for doesn't exist or has been relocated."
        noindex
      />
      <div className="text-center max-w-lg px-4">
        <p className="text-gold mb-4" style={{ fontSize: "72px", fontWeight: 700 }}>404</p>
        <h1 className="text-foreground mb-4" style={{ fontSize: "24px", fontWeight: 600 }}>
          Page Not Found
        </h1>
        <p className="text-muted-foreground mb-8" style={{ fontSize: "15px", lineHeight: "1.7" }}>
          The page you're looking for doesn't exist or has been relocated.
          Navigate back to the enterprise hub.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-gold text-navy-brand px-8 py-3 hover:bg-gold-light transition-colors"
          style={{ fontSize: "14px", fontWeight: 600 }}
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Home
        </Link>
      </div>
    </div>
  );
}
