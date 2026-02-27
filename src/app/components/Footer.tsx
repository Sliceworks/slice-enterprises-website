import { Link } from "react-router";

const footerLinks = {
  divisions: [
    { name: "Verified Property", path: "/verified-property" },
    { name: "Vision Web Builders", path: "/vision-web-builders" },
    { name: "The Kreative's Hub", path: "/kreatives-hub" },
    { name: "The Rules Podcast", path: "/rules-podcast" },
  ],
  company: [
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Partnerships", path: "/contact#partnerships" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-navy border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gold flex items-center justify-center">
                <span className="text-navy tracking-wider" style={{ fontSize: "12px", fontWeight: 700 }}>SE</span>
              </div>
              <span className="text-foreground tracking-widest" style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.15em" }}>
                SLICE ENTERPRISES
              </span>
            </div>
            <p className="text-muted-foreground max-w-xs" style={{ fontSize: "14px", lineHeight: "1.7" }}>
              A multi-division enterprise platform operating across real estate, media, and digital infrastructure.
            </p>
          </div>

          {/* Divisions */}
          <div>
            <h4 className="text-gold tracking-widest mb-6" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.15em" }}>
              DIVISIONS
            </h4>
            <ul className="space-y-3">
              {footerLinks.divisions.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    style={{ fontSize: "14px" }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-gold tracking-widest mb-6" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.15em" }}>
              COMPANY
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    style={{ fontSize: "14px" }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <p className="text-muted-foreground" style={{ fontSize: "13px" }}>
                Sliceenterprises24@gmail.com
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gold/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground" style={{ fontSize: "13px" }}>
            &copy; {new Date().getFullYear()} Slice Enterprises. All rights reserved.
          </p>
          <p className="text-muted-foreground/60" style={{ fontSize: "12px", letterSpacing: "0.1em" }}>
           ACCESS. LEGACY. FREEDOM.
          </p>
        </div>
      </div>
    </footer>
  );
}
