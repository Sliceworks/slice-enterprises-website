import { Link } from "react-router";
import { Download, ChevronLeft, FileText } from "lucide-react";
import { SEO } from "../components/SEO";
import "../../styles/iied-audit.css";

export function IIEDAssessment() {
  const pdfUrl = "/iied-research-visibility-assessment.pdf";

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col overflow-x-hidden">
      <SEO
        title="Research Visibility & AI Discoverability Assessment: IIED"
        description="How emerging search behavior affects the reach of evidence-based research. Prepared for IIED by Vision Web Builders."
        canonical="/assessments/iied-research-visibility-assessment.pdf"
      />

      {/* Header */}
      <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-[#0C2D48] border-b border-slate-700 z-50 shrink-0 sticky top-0 w-full shadow-md">
        {/* Left: Back to Site */}
        <div className="flex items-center z-20">
          <Link
            to="/vision-web-builders"
            className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors group"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform text-[#27A04F]" />
            <span className="hidden sm:inline text-xs sm:text-sm font-medium tracking-wide">Back to Vision Web Builders</span>
            <span className="inline sm:hidden text-xs font-medium tracking-wide">Back</span>
          </Link>
        </div>

        {/* Center: Title (Absolutely centered to ensure no overlap and perfect alignment) */}
        <div className="absolute inset-x-0 top-0 bottom-0 flex items-center justify-center pointer-events-none px-16 sm:px-24">
          <div className="flex items-center gap-2 text-center max-w-full">
            <FileText className="hidden sm:inline w-4 h-4 text-[#27A04F] shrink-0" />
            <h1 className="text-xs sm:text-sm font-semibold tracking-wider text-white truncate max-w-[150px] xs:max-w-[200px] sm:max-w-md">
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
            className="flex items-center justify-center gap-2 bg-[#27A04F] text-white p-2 sm:px-3.5 sm:py-1.5 hover:bg-[#208741] transition-all rounded shadow-md"
            title="Download PDF"
          >
            <Download className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            <span className="hidden sm:inline text-xs font-semibold tracking-wide">Download PDF</span>
          </a>
        </div>
      </header>

      {/* Main Audit Content */}
      <main className="flex-1 bg-white w-full iied-audit-container">
        {/* 1. COVER PAGE */}
        <div className="container cover">
          <h1>Research Visibility &amp;<br />AI Discoverability Assessment: IIED</h1>
          <p className="cover-subtitle">How emerging search behaviour affects the reach of evidence-based research</p>
          
          <div className="cover-meta">
            <p><strong>Prepared for:</strong> International Institute for Environment and Development</p>
            <p><strong>Prepared by:</strong> Vision Web Builders, a division of Slice Enterprises</p>
            <p><strong>Date:</strong> July 2026</p>
          </div>
        </div>
        
        {/* 2. THE SHIFT */}
        <div className="container">
          <h2>The Shift</h2>
          
          <p>Researchers, policymakers, journalists, and funders no longer discover information exclusively through traditional search engines. They are increasingly starting their discovery journey with AI assistants—tools like ChatGPT, Perplexity, Claude, and Gemini.</p>
        
          <p>These systems do not browse the web like humans do. They ingest, summarise, and cite data based on specific, machine-readable signals. For research organisations, this technological shift introduces a profound risk: <strong>if your content isn't machine-readable, it becomes invisible, even if the quality of the research is exceptional.</strong></p>
        
          <p>The International Institute for Environment and Development (IIED) produces world-class research. The institute's legacy of policy influence is undeniable. However, the digital infrastructure supporting the discovery of that research has not evolved at the same pace as how the world now finds information.</p>
        
          <p>This is not a traditional "SEO" assessment. It is an evaluation of whether IIED's decades of research investment will continue to reach the audiences it was designed to serve in an AI-first paradigm.</p>
        </div>
        
        {/* 3. THE COST OF INACTION */}
        <div className="container">
          <h2>The Cost of Inaction</h2>
          
          <p>When digital infrastructure lags behind search behaviour, the cost is measured in lost policy influence and diminished research reach. Below is an assessment of IIED's current digital state versus the optimised state required for modern discoverability.</p>
        
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Dimension</th>
                <th>Current State</th>
                <th>What This Means</th>
                <th>Optimized State</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Research AI Discoverability</strong></td>
                <td>Limited</td>
                <td>AI systems cannot reliably interpret, attribute, or surface IIED publications.</td>
                <td>Structured metadata enables accurate citation and prominent surfacing.</td>
              </tr>
              <tr>
                <td><strong>Publication Indexing</strong></td>
                <td>Partial</td>
                <td>Search engines may overlook or misclassify critical research outputs.</td>
                <td>Comprehensive indexing ensures research appears in relevant policy queries.</td>
              </tr>
              <tr>
                <td><strong>Global Accessibility</strong></td>
                <td>Inconsistent</td>
                <td>WCAG compliance gaps may exclude researchers with disabilities.</td>
                <td>Full compliance expands audience reach and meets stringent donor standards.</td>
              </tr>
              <tr>
                <td><strong>Research Reuse</strong></td>
                <td>Restricted</td>
                <td>A PDF-first approach severely limits text remixing, parsing, and automated citation.</td>
                <td>HTML summaries + structured data dramatically increase citation potential.</td>
              </tr>
              <tr>
                <td><strong>Operational Risk</strong></td>
                <td>Present</td>
                <td>Outdated technical infrastructure creates ongoing security and maintenance exposure.</td>
                <td>Modern, proactively maintained platforms reduce long-term institutional risk.</td>
              </tr>
            </tbody>
          </table>
        
          <div className="mission-callout">
            <p>These limitations do not reflect the quality of IIED's research. They reflect a structural gap between research production and research infrastructure.</p>
          </div>
        </div>
        
        {/* 4. THE AUDIT FINDINGS */}
        <div className="container">
          <h2>The Audit Findings</h2>
          <p>We have consolidated our technical assessment into five strategic themes. For each theme, we have identified the core business problem, provided verifiable evidence, and outlined the organisational outcome of resolving the issue.</p>
        
          {/* THEME A */}
          <div className="avoid-break">
            <div className="theme-header">
              <div className="theme-icon">A</div>
              <h3 class="theme-title">AI Discoverability &amp; Machine Readability</h3>
            </div>
            
            <p><strong>The Problem:</strong> IIED's website lacks the explicit instructions and structured data that AI models require to properly ingest and cite institutional knowledge.</p>
        
            <div className="screenshot-mock">
              <div className="screenshot-header">🌐 iied.org/publications (Source Code Analysis)</div>
              <div className="screenshot-body">
                <div className="mock-content">
                  {"<html lang=\"en\">"}<br />
                  {"<head>"}<br />
                  {"\u00a0\u00a0<title>Climate Finance Briefing</title>"}
                </div>
                <div className="red-annotation">
                  <div className="mock-content">
                    {"<!-- CRITICAL GAP -->"}<br />
                    {"<!-- No JSON-LD 'ScholarlyArticle' Schema detected -->"}<br />
                    {"<!-- No 'Organization' publisher metadata detected -->"}<br />
                    {"<!-- AI cannot programmatically verify authorship -->"}
                  </div>
                </div>
              </div>
            </div>
        
            <div className="impact-callout">
              <div className="impact-callout-title">Business Impact</div>
              <p>When policymakers ask AI assistants for evidence on climate resilience or land rights, IIED research may not surface accurately—or at all.</p>
            </div>
        
            <div className="finding-meta">
              <strong>The Fix:</strong> 
              <span>Implement structured publication metadata, an <em>llms.txt</em> AI-guidance file, and schema.org Article/Dataset markup.</span>
              <strong>Effort:</strong> 
              <span>Medium</span>
              <strong>Outcome:</strong> 
              <span>Research becomes directly citable and attributable in AI-assisted policy discovery.</span>
            </div>
          </div>
        </div>
        
        <div className="container">
          {/* THEME B */}
          <div className="avoid-break">
            <div className="theme-header">
              <div className="theme-icon">B</div>
              <h3 class="theme-title">Research Publication Architecture</h3>
            </div>
            
            <p><strong>The Problem:</strong> The platform relies heavily on downloadable PDFs, with limited HTML executive summaries. Furthermore, related research is not strongly interconnected.</p>
        
            <div className="screenshot-mock">
              <div className="screenshot-header">🌐 iied.org/g00433 (Publication Landing Page)</div>
              <div className="screenshot-body">
                <div className="mock-content visual">
                  <div className="mock-skeleton-title"></div>
                  <div className="mock-skeleton-text short"></div>
                </div>
                <div className="red-annotation">
                  <div className="mock-content visual">
                    <strong style={{ color: "#E63946" }}>Download PDF (3.2 MB)</strong><br /><br />
                    <span style={{ color: "var(--text-muted)" }}>[ Missing: HTML Executive Summary ]</span><br />
                    <span style={{ color: "var(--text-muted)" }}>[ Missing: Cross-linked related thematic publications ]</span><br />
                    <span style={{ color: "var(--text-muted)" }}>[ Missing: Descriptive URL routing (currently /g00433) ]</span>
                  </div>
                </div>
              </div>
            </div>
        
            <div className="impact-callout">
              <div className="impact-callout-title">Business Impact</div>
              <p>Search engines and AI systems struggle to extract deep meaning from PDFs. Related research remains siloed, drastically reducing cross-topic discovery and organic reach.</p>
            </div>
        
            <div className="finding-meta">
              <strong>The Fix:</strong> 
              <span>Transition to HTML research summaries for priority publications, implement topic clustering, and migrate to descriptive URLs.</span>
              <strong>Effort:</strong> 
              <span>Medium-High</span>
              <strong>Outcome:</strong> 
              <span>Publications transform from isolated documents into an interconnected, highly visible knowledge network.</span>
            </div>
          </div>
        </div>
        
        <div className="container">
          {/* THEME C */}
          <div className="avoid-break">
            <div className="theme-header">
              <div className="theme-icon">C</div>
              <h3 class="theme-title">Technical Performance &amp; Accessibility</h3>
            </div>
            
            <p><strong>The Problem:</strong> Publicly verifiable accessibility targets are not explicitly codified, and unoptimised technical delivery creates friction for users with slow connections.</p>
        
            <div className="screenshot-mock">
              <div className="screenshot-header">🌐 Web Accessibility &amp; Performance Audit</div>
              <div className="screenshot-body">
                <div className="red-annotation">
                  <div className="mock-content visual">
                    <strong>Accessibility Statement:</strong> "We follow W3C guidelines."<br /><br />
                    <span style={{ color: "#E63946" }}>[ Missing: Specific WCAG 2.1 AA Compliance Target ]</span><br />
                    <span style={{ color: "#E63946" }}>[ Requires Validation: ARIA landmarks and screen-reader logic ]</span><br />
                    <span style={{ color: "#E63946" }}>[ Requires Validation: Core Web Vitals (LCP/CLS) for 3G networks ]</span>
                  </div>
                </div>
              </div>
            </div>
        
            <div className="impact-callout">
              <div className="impact-callout-title">Business Impact</div>
              <p>Slow or inaccessible sites exclude researchers in low-bandwidth environments (the Global South) and violate strict accessibility standards increasingly expected by institutional donors.</p>
            </div>
        
            <div className="finding-meta">
              <strong>The Fix:</strong> 
              <span>Execute rigorous performance optimisation and comprehensive accessibility remediation to meet formal WCAG standards.</span>
              <strong>Effort:</strong> 
              <span>Medium</span>
              <strong>Outcome:</strong> 
              <span>Research is frictionless and accessible to all audiences, including those with disabilities and limited connectivity.</span>
            </div>
          </div>
          
          <div className="h-px bg-slate-100 my-8"></div>
        
          {/* THEME D */}
          <div className="avoid-break">
            <div className="theme-header">
              <div className="theme-icon">D</div>
              <h3 class="theme-title">Search, Discovery &amp; Measurement Infrastructure</h3>
            </div>
            
            <p><strong>The Problem:</strong> Indexing limitations prevent search engines from fully crawling the extensive publication archive, while a lack of advanced event tracking creates blind spots around research downloads and referral sources.</p>
        
            <div className="screenshot-mock">
              <div className="screenshot-header">🌐 Search &amp; Analytics Integration Console</div>
              <div className="screenshot-body">
                <div className="red-annotation">
                  <div className="mock-content visual">
                    <strong>Indexation &amp; Query Tracking:</strong><br />
                    <span style={{ color: "#E63946" }}>[ Missing: Structured Search Query Tracking ]</span><br />
                    <span style={{ color: "#E63946" }}>[ Missing: Automated XML Sitemap Segmentation ]</span><br />
                    <span style={{ color: "#E63946" }}>[ Missing: PDF Download &amp; Attribution Tracking ]</span>
                  </div>
                </div>
              </div>
            </div>
        
            <div className="impact-callout">
              <div className="impact-callout-title">Business Impact</div>
              <p>High-value research competes poorly against less authoritative but technically optimised sources. Simultaneously, a lack of tracking prevents IIED from proving dissemination success to donors.</p>
            </div>
        
            <div className="finding-meta">
              <strong>The Fix:</strong> 
              <span>Restructure XML sitemaps, establish a unified event-tracking framework for downloads/citations, and optimize crawl efficiency.</span>
              <strong>Effort:</strong> 
              <span>Medium</span>
              <strong>Outcome:</strong> 
              <span>A highly discoverable archive paired with deep audience intelligence to track and prove real-world policy influence.</span>
            </div>
          </div>
        </div>
        
        {/* 5. IMPLEMENTATION ROADMAP */}
        <div className="container">
          <h2>Implementation Roadmap</h2>
          <p>To mitigate risk and ensure continuous operation, we structure implementation into three distinct phases. <em>This phasing minimises disruption to publishing schedules and allows IIED to validate impact before scaling.</em></p>
        
          <div className="timeline">
            <div className="timeline-phase">
              <div className="timeline-title">Phase 1: Foundation</div>
              <div className="timeline-duration">Weeks 1-4</div>
              <ul className="timeline-list">
                <li>AI discoverability implementation (llms.txt, structured data, schema)</li>
                <li>Critical technical SEO fixes and URL routing strategy</li>
                <li>Core Web Vitals remediation for mobile performance</li>
              </ul>
              <div className="timeline-outcome">Expected Outcome: Immediate improvement in machine readability and search performance.</div>
            </div>
        
            <div className="timeline-phase">
              <div className="timeline-title">Phase 2: Research Architecture</div>
              <div className="timeline-duration">Weeks 5-10</div>
              <ul className="timeline-list">
                <li>HTML summary templates for priority historical publications</li>
                <li>Topic clustering and internal linking automation</li>
                <li>Author authority pages with embedded academic identifiers</li>
              </ul>
              <div className="timeline-outcome">Expected Outcome: Publications become interconnected, globally discoverable knowledge assets.</div>
            </div>
        
            <div className="timeline-phase">
              <div className="timeline-title">Phase 3: Optimization &amp; Intelligence</div>
              <div className="timeline-duration">Ongoing</div>
              <ul className="timeline-list">
                <li>Accessibility compliance completion (targeting WCAG 2.1 AA)</li>
                <li>Research performance dashboards and data architecture</li>
                <li>Quarterly AI visibility reporting and tuning</li>
              </ul>
              <div className="timeline-outcome">Expected Outcome: Continuous measurement and improvement of research reach.</div>
            </div>
          </div>
        </div>
        
        {/* 6. WHY VISION WEB BUILDERS */}
        <div className="container">
          <h2>Why Vision Web Builders</h2>
          
          <p>We prepared this assessment because we believe organisations like IIED deserve digital infrastructure that matches the exceptional quality of their research.</p>
        
          <p>Vision Web Builders, a division of Slice Enterprises, specialises in enterprise web development, technical SEO, AI discoverability, and accessibility for knowledge-intensive sectors.</p>
        
          <p>We work exclusively with research organisations, NGOs, and mission-driven institutions. We understand the unique constraints our clients operate under: limited budgets, high institutional scrutiny, and a zero-tolerance policy for operational disruption.</p>
        
          <p>Our approach does not involve discarding existing systems; rather, we modernise your existing content management architecture to interface flawlessly with the next generation of search and AI technology.</p>
        
          <div className="mission-callout animate-pulse" style={{ textAlign: "left" }}>
            <p style={{ fontSize: "0.9rem", fontWeight: 500 }}><em>Please note: This assessment reflects publicly available observations. A deeper, conclusive technical review would require access to IIED's analytics, CMS backend, and publishing workflows.</em></p>
          </div>
        </div>
        
        {/* 7. NEXT STEPS */}
        <div className="container">
          <h2>Next Steps</h2>
          
          <p>We would welcome the opportunity to walk through these findings with your digital, communications, or operations team.</p>
        
          <p>The assessment can be reviewed in a concise 30-minute call. If these priorities align with your current digital strategy, we can discuss a phased implementation that respects your publishing calendar and procurement processes.</p>
        
          <div className="contact-block shadow-lg">
            <p>To schedule a review, please contact:</p>
            <strong>admin@sliceincorporated.site</strong><br /><br />
            <a href="https://sliceincorporated.site/vision-web-builders">sliceincorporated.site/vision-web-builders</a>
          </div>
        </div>
      </main>
    </div>
  );
}
