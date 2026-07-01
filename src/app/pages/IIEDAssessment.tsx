import { Link } from "react-router";
import { Download, ChevronLeft, FileText } from "lucide-react";
import { SEO } from "../components/SEO";

export function IIEDAssessment() {
  const pdfUrl = "/iied-research-visibility-assessment.pdf";

  return (
    <div className="min-h-screen bg-navy text-foreground flex flex-col overflow-hidden">
      <SEO
        title="Prepared for IIED | Vision Web Builders"
        description="IIED Research Visibility Assessment report, prepared by Vision Web Builders."
        canonical="/assessments/iied-research-visibility-assessment.pdf"
      />

      {/* Header */}
      <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-navy/90 backdrop-blur-md border-b border-white/10 z-10 shrink-0">
        {/* Left: Back to Site */}
        <Link
          to="/vision-web-builders"
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
        >
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          <span className="text-xs sm:text-sm font-medium tracking-wide">Back to Vision Web Builders</span>
        </Link>

        {/* Center: Title */}
        <div className="hidden md:flex items-center gap-2">
          <FileText className="w-4 h-4 text-tech-blue-light" />
          <h1 className="text-sm font-semibold tracking-wider text-foreground">
            Prepared for IIED <span className="text-muted-foreground/45">|</span> Vision Web Builders
          </h1>
        </div>

        {/* Mobile Title (just text, smaller) */}
        <div className="flex md:hidden text-center">
          <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-foreground">
            Prepared for IIED
          </span>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <a
            href={pdfUrl}
            download="iied-research-visibility-assessment.pdf"
            className="flex items-center gap-2 bg-tech-blue text-white px-3.5 py-1.5 hover:bg-tech-blue-light transition-all rounded shadow-md hover:shadow-tech-blue/20"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="text-xs font-semibold tracking-wide">Download</span>
          </a>
        </div>
      </header>

      {/* PDF Viewer Body */}
      <main className="flex-1 w-full h-[calc(100vh-4rem)] bg-charcoal/30 relative">
        <iframe
          src={`${pdfUrl}#toolbar=1&navpanes=0`}
          title="IIED Research Visibility Assessment"
          className="w-full h-full border-0"
          loading="lazy"
        />
      </main>
    </div>
  );
}
