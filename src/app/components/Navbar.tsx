import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { useTheme } from "../hooks/useTheme";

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
  const { theme, toggleTheme } = useTheme();

  const isVisionPage = location.pathname === "/vision-web-builders";
  const isLight = theme === "light";

  return (
    <nav className="fixed top-0 left-0 right-0 z-[60] bg-navy/45 backdrop-blur-xl border-b border-white/20 shadow-[0_8px_32px_rgba(2,6,23,0.35)]">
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
            {isVisionPage ? (
              <>
                <button
                  onClick={toggleTheme}
                  aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
                  className="w-9 h-9 rounded-md inline-flex items-center justify-center text-white text-[18px] leading-none bg-black/30 border border-white/25 hover:text-gold transition-colors drop-shadow-[0_1px_8px_rgba(2,6,23,0.75)]"
                >
                  {isLight ? "☀" : "☾"}
                </button>
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  aria-label={isOpen ? "Close menu" : "Open menu"}
                  className="w-9 h-9 rounded-md inline-flex items-center justify-center text-white text-[21px] leading-none bg-black/30 border border-white/25 hover:text-gold transition-colors drop-shadow-[0_1px_8px_rgba(2,6,23,0.75)]"
                >
                  {isOpen ? "×" : "☰"}
                </button>
              </>
            ) : (
              <>
                <ThemeToggle />
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="p-2 rounded-md text-muted-foreground hover:text-foreground transition-colors mix-blend-normal"
                >
                  {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                </button>
              </>
            )}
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
