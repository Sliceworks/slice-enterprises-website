import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

import { GlitchText } from "./GlitchText";

const navLinks = [
  { name: "Verified Property", path: "/verified-property" },
  { name: "Vision Web Builders", path: "/vision-web-builders" },
  { name: "The Kreative's Hub", path: "/kreatives-hub" },
  { name: "The Rules Podcast", path: "/rules-podcast" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);

  const isVisionPage = location.pathname === "/vision-web-builders";

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (!navRef.current?.contains(target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, { passive: true });
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-[60] bg-navy/45 backdrop-blur-xl border-b border-white/20 shadow-[0_8px_32px_rgba(2,6,23,0.35)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20 min-w-0">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1.5 shrink-0 min-w-0">
            <img
              src="/logo.png"
              alt="Slice Enterprises logo"
              className="w-11 h-11 object-contain"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <div className={isVisionPage ? "hidden xl:block min-w-0" : "hidden md:block min-w-0"}>
              {isVisionPage ? (
                <GlitchText 
                  text="SLICE ENTERPRISES" 
                  enabled={true} 
                  className="font-[800] tracking-[0.2em] uppercase" 
                  doneClassName="brand-wordmark" 
                  style={{ fontSize: "15.5px" }}
                />
              ) : (
                <span className="brand-wordmark" style={{ fontSize: "15.5px" }}>
                  SLICE ENTERPRISES
                </span>
              )}
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center ml-auto">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`engineered-nav-link px-2.5 xl:px-3 py-2 transition-colors duration-200 ${
                  location.pathname.startsWith(link.path)
                    ? "text-gold is-active"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                style={{ fontSize: "14px", fontWeight: 500, letterSpacing: "0.05em" }}
              >
                {link.name}
              </Link>
            ))}
            <div className="w-px h-5 bg-gold/15 mx-2" />
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className={`flex items-center gap-1 lg:hidden ${isVisionPage ? "relative z-[75]" : ""}`}>
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="p-2 rounded-md text-muted-foreground hover:text-foreground transition-colors mix-blend-normal"
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-navy/98 backdrop-blur-md border-t border-gold/10">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 transition-colors duration-200 ${
                  location.pathname.startsWith(link.path)
                    ? "text-gold bg-gold/5 border-l-2 border-gold"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                }`}
                style={{ fontSize: "15.5px", fontWeight: 500, letterSpacing: "0.05em" }}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
