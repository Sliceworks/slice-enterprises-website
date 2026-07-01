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
      <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-navy/90 backdrop-blur-md border-b border-border z-10 shrink-0 relative">
        {/* Left: Back to Site */}
        <div className="flex items-center z-20">
          <Link
            to="/vision-web-builders"
            className="flex items-center gap-1.5 text-foreground/70 hover:text-foreground transition-colors group"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform text-tech-blue-light" />
            <span className="hidden sm:inline text-xs sm:text-sm font-medium tracking-wide">Back to Vision Web Builders</span>
            <span className="inline sm:hidden text-xs font-medium tracking-wide">Back</span>
          </Link>
        </div>

        {/* Center: Title (Absolutely centered to ensure no overlap and perfect alignment) */}
        <div className="absolute inset-x-0 top-0 bottom-0 flex items-center justify-center pointer-events-none px-16 sm:px-24">
          <div className="flex items-center gap-2 text-center max-w-full">
            <FileText className="hidden sm:inline w-4 h-4 text-tech-blue-light shrink-0" />
            <h1 className="text-xs sm:text-sm font-semibold tracking-wider text-foreground truncate max-w-[150px] xs:max-w-[200px] sm:max-w-md">
              <span className="hidden md:inline">Prepared for IIED | Vision Web Builders</span>
              <span className="inline md:hidden">Prepared for IIED</span>
            </h1>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3 z-20">
          <a
            href={pdfUrl}
            download="iied-research-visibility-assessment.pdf"
            className="flex items-center justify-center gap-2 bg-tech-blue text-white p-2 sm:px-3.5 sm:py-1.5 hover:bg-tech-blue-light transition-all rounded shadow-md hover:shadow-tech-blue/20"
            title="Download PDF"
          >
            <Download className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            <span className="hidden sm:inline text-xs font-semibold tracking-wide">Download</span>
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
