/**
 * prerender.mjs
 *
 * Post-build static prerender script for Slice Enterprises.
 *
 * WHAT IT DOES:
 *   After `vite build` produces dist/index.html (a generic SPA shell), this script
 *   writes a per-route index.html for every known static route with:
 *     - Page-specific <title> and <meta name="description">
 *     - Page-specific <link rel="canonical">
 *     - All JSON-LD <script type="application/ld+json"> schemas from that page
 *
 * WHY IT MATTERS:
 *   AI crawlers (GPTBot, PerplexityBot, ClaudeBot, etc.) and traditional SEO bots
 *   that do not execute JavaScript will see the SPA shell's generic <head> instead
 *   of the page-specific metadata injected by react-helmet-async at runtime.
 *   This script bakes the correct metadata into the HTML at build time so every
 *   crawler gets the right content without JS execution.
 *
 * HOW IT WORKS:
 *   1. Reads dist/index.html (the Vite build output)
 *   2. For each route, replaces the generic <title>, <meta name="description">,
 *      <link rel="canonical">, and injects all JSON-LD schemas before </head>
 *   3. Writes the result to dist/<route>/index.html
 *   4. The root route (/) overwrites dist/index.html directly
 *
 * USAGE:
 *   Called automatically via the "postbuild" npm script.
 *   Can also be run manually: node scripts/prerender.mjs
 */

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve, join } from "node:path";

const SITE_URL = "https://sliceincorporated.site";
const DIST_DIR = resolve(process.cwd(), "dist");

// ─── Route Definitions ────────────────────────────────────────────────────────
// Each entry defines the static metadata to bake into the HTML shell for that route.
// Schema arrays match what react-helmet-async would inject at runtime.

const routes = [
  {
    path: "/",
    outDir: "", // writes to dist/index.html directly
    title: "Enterprise Holding Company Nigeria | Land Investment, Web Development & Media – Slice Enterprises",
    description:
      "Slice Enterprises is a Nigerian enterprise holding company offering verified land investment in Nigeria, professional web development for businesses, media production, and podcast publishing. Founded by Onovo Michael.",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Slice Enterprises",
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        founder: { "@type": "Person", "@id": `${SITE_URL}/#onovo-michael`, name: "Onovo Michael" },
        description:
          "A Nigerian enterprise holding company operating across verified land investment, enterprise web development, professional music and media production, and strategic business publishing.",
        hasPart: [
          {
            "@type": "Organization",
            name: "Verified Property",
            description: "Verified land investment company in Nigeria offering structured land acquisition and real estate investment.",
            url: `${SITE_URL}/verified-property`,
          },
          {
            "@type": "Organization",
            name: "Vision Web Builders",
            description: "Enterprise web development company in Nigeria building professional websites and digital systems for businesses.",
            url: `${SITE_URL}/vision-web-builders`,
          },
          {
            "@type": "Organization",
            name: "The Kreative's Hub",
            description: "Professional music production studio and media production company in Nigeria.",
            url: `${SITE_URL}/kreatives-hub`,
          },
          {
            "@type": "Organization",
            name: "The Rules Podcast",
            description: "Business and enterprise leadership podcast by Slice Enterprises.",
            url: `${SITE_URL}/rules-podcast`,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is Slice Enterprises?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Slice Enterprises is a Nigerian enterprise holding company founded by Onovo Michael. It operates four divisions: Verified Property (land investment in Nigeria), Vision Web Builders (web development for businesses in Nigeria), The Kreative's Hub (music and media production), and The Rules Podcast (business leadership content).",
            },
          },
          {
            "@type": "Question",
            name: "How do I buy verified land in Nigeria?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Through Verified Property — the land investment division of Slice Enterprises — you can browse verified land listings, review property documentation, and submit an investment inquiry. All properties are vetted for title integrity and legal compliance before listing. Visit https://sliceincorporated.site/verified-property to see available plots.",
            },
          },
          {
            "@type": "Question",
            name: "Does Slice Enterprises build websites for small businesses in Nigeria?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Vision Web Builders, the web development division of Slice Enterprises, builds professional websites, web applications, school management systems, and custom business software for companies across Nigeria and internationally. Projects start from $5,000. Visit https://sliceincorporated.site/vision-web-builders to request a quote.",
            },
          },
          {
            "@type": "Question",
            name: "Is land investment in Nigeria safe?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Through Verified Property (Slice Enterprises), land investments are protected through institutional-grade vetting. Each property undergoes title verification and legal compliance review before it is listed. This reduces the risk of fraud or disputes common in the Nigerian real estate market.",
            },
          },
          {
            "@type": "Question",
            name: "What web development services are available for startups in Nigeria?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Vision Web Builders provides websites, web apps, e-commerce platforms, school systems, automation software, and custom enterprise solutions for startups in Nigeria. They offer project-based pricing and work with businesses ranging from early-stage startups to established corporations.",
            },
          },
          {
            "@type": "Question",
            name: "What music and media production services are available in Nigeria?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The Kreative's Hub offers professional music recording, mixing, mastering, audio engineering, podcast production, brand video production, photography, and creative strategy for artists and commercial brands in Nigeria. They also run the Young Dreamers program — a free mentorship initiative for emerging young creatives.",
            },
          },
          {
            "@type": "Question",
            name: "Who founded Slice Enterprises?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Slice Enterprises was founded by Onovo Michael, an entrepreneur and enterprise architect based in Enugu, Nigeria. The company operates across real estate, technology, media, and publishing under centralized governance.",
            },
          },
          {
            "@type": "Question",
            name: "How can I contact Slice Enterprises?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can contact Slice Enterprises via the website contact page at https://sliceincorporated.site/contact, by email at Sliceenterprises24@gmail.com, or by phone at +234-706-145-5170. The office is located at Polystar Mall, Enugu, Nigeria.",
            },
          },
        ],
      },
    ],
  },

  {
    path: "/about",
    outDir: "about",
    title: "Onovo Michael — Founder & CEO of Slice Enterprises",
    description:
      "Onovo Michael is the founder and CEO of Slice Enterprises, a Nigerian enterprise holding company operating across land investment, web development, media production, and business publishing.",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": "https://sliceincorporated.site/#onovo-michael",
        name: "Onovo Michael",
        alternateName: ["Onovo Michael", "Michael Onovo"],
        jobTitle: "Founder & Chief Executive Officer",
        description: "Onovo Michael is the founder and CEO of Slice Enterprises, a Nigerian enterprise holding company. He operates divisions across structured land investment (Verified Property), enterprise web development (Vision Web Builders), professional media production (The Kreative's Hub), and strategic business publishing (The Rules Podcast).",
        image: "https://sliceincorporated.site/founder.png",
        url: "https://sliceincorporated.site/about",
        sameAs: [
          "https://www.linkedin.com/in/slice-enterprisesprofile/",
          "https://www.facebook.com/share/19EBTiFys4/",
          "https://www.instagram.com/thekreative._/",
          "https://x.com/Preacher__Mike",
          "https://sliceincorporated.site/about"
        ],
        worksFor: {
          "@type": "Organization",
          "@id": "https://sliceincorporated.site/#organization",
          name: "Slice Enterprises",
          url: "https://sliceincorporated.site"
        },
        hasOccupation: {
          "@type": "Occupation",
          name: "Entrepreneur & Enterprise Architect",
          occupationLocation: {
            "@type": "Country",
            name: "Nigeria"
          }
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Enugu",
          addressRegion: "Enugu",
          addressCountry: "NG"
        },
        nationality: "Nigerian",
        knowsAbout: [
          "Enterprise holding company management",
          "Land investment in Nigeria",
          "Web development for businesses",
          "Music and media production",
          "Business strategy and governance",
          "Real estate investment",
          "Digital infrastructure",
          "Entrepreneurship in Nigeria"
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "@id": "https://sliceincorporated.site/about#webpage",
        name: "Onovo Michael — Founder & CEO of Slice Enterprises",
        url: `${SITE_URL}/about`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": "https://sliceincorporated.site/#onovo-michael" },
        mainEntity: { "@id": "https://sliceincorporated.site/#onovo-michael" }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Onovo Michael", item: `${SITE_URL}/about` },
        ],
      },
    ],
  },

  {
    path: "/verified-property",
    outDir: "verified-property",
    title: "Buy Verified Land in Nigeria | Structured Land Investment – Verified Property by Slice Enterprises",
    description:
      "Verified Property is Slice Enterprises' land investment division. Buy verified land and real estate in Nigeria with title verification, payment flexibility, and legal documentation. Browse available plots and submit an inquiry today.",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Verified Property Listings",
        url: `${SITE_URL}/verified-property`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How do I verify land in Nigeria before buying?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Verified Property (a division of Slice Enterprises) verifies every land listing before it goes live. Verification includes title document review, legal compliance checks, and property documentation audits. When you purchase through Verified Property, you receive structured documentation for your investment. This eliminates the most common risks in Nigerian land transactions.",
            },
          },
          {
            "@type": "Question",
            name: "Is land in Nigeria safe to buy?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, when purchased through a verified platform. Verified Property lists only lands that have passed a due diligence review. Each property is vetted for legal title and compliance before listing. Buyers receive full documentation and can submit inquiries directly to begin the acquisition process.",
            },
          },
          {
            "@type": "Question",
            name: "Can I buy land in Nigeria on installment payment?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Verified Property offers structured payment frameworks that include installment and phased payment options for qualifying properties. Contact us through the inquiry form to discuss payment structure options for any listing.",
            },
          },
          {
            "@type": "Question",
            name: "What types of properties are available on Verified Property?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Verified Property lists land plots, residential properties, and commercial real estate across multiple Nigerian states. Listings are filtered by type (land, apartment, commercial), location/state, and availability status (Available, Reserved, Sold).",
            },
          },
          {
            "@type": "Question",
            name: "How do I start a land investment with Verified Property?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Browse the property listings, select a property that matches your investment goals, and click 'Submit Inquiry' or visit the contact page at https://sliceincorporated.site/contact. Our team will respond with full documentation, pricing breakdown, and next steps within 48 hours.",
            },
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Verified Property", item: `${SITE_URL}/verified-property` },
        ],
      },
    ],
  },

  {
    path: "/vision-web-builders",
    outDir: "vision-web-builders",
    title: "Professional Website Development for Businesses in Nigeria | Vision Web Builders – Slice Enterprises",
    description:
      "Vision Web Builders builds professional websites, web apps, school systems, and custom business software for companies in Nigeria. Enterprise-grade digital infrastructure starting from $5,000. Request a free quote.",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Enterprise Web Development Nigeria",
        provider: {
          "@type": "Organization",
          name: "Vision Web Builders",
          parentOrganization: { "@id": `${SITE_URL}/#organization` },
        },
        description:
          "Professional website development for businesses in Nigeria. Custom web systems, web applications, school management systems, business automation software, and enterprise digital infrastructure.",
        areaServed: ["Nigeria", "Worldwide"],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How much does it cost to build a business website in Nigeria?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Vision Web Builders prices projects based on scope and complexity. Standard business websites start from $5,000. Custom web applications and enterprise systems range from $15,000 to $150,000+. We provide a detailed proposal after an initial consultation. Fill out the quote form to get started.",
            },
          },
          {
            "@type": "Question",
            name: "How long does it take to build a website for my business?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Standard business websites typically take 1–3 months. Web applications and custom platforms take 3–6 months. Complex enterprise systems such as school portals, ERP software, or surveillance integrations may take 6–12 months. All timelines are confirmed in the project proposal.",
            },
          },
          {
            "@type": "Question",
            name: "What types of websites and digital systems does Vision Web Builders build?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Vision Web Builders builds: business websites, e-commerce stores, web applications, school management systems, hospital and clinic portals, government and institutional platforms, CCTV and surveillance dashboards, business automation systems, and custom enterprise software. We serve startups, SMEs, schools, hospitals, and government agencies in Nigeria and globally.",
            },
          },
          {
            "@type": "Question",
            name: "Can Vision Web Builders build a website for a small business or startup?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Vision Web Builders works with businesses of all sizes — from early-stage startups to established corporations. We tailor the scope and pricing to match your budget and goals. Contact us or fill out the quote form to discuss your project.",
            },
          },
          {
            "@type": "Question",
            name: "How do I get a website quote from Vision Web Builders?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Fill out the quote request form on this page with your project type, budget range, timeline, and project description. Our engineering team will review your submission and respond with a proposal within 48 hours.",
            },
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Vision Web Builders", item: `${SITE_URL}/vision-web-builders` },
        ],
      },
    ],
  },

  {
    path: "/kreatives-hub",
    outDir: "kreatives-hub",
    title: "Professional Music Production Studio & Media Services Nigeria | The Kreative's Hub – Slice Enterprises",
    description:
      "The Kreative's Hub is a professional music production studio and media production company in Nigeria. We offer audio engineering, mixing, mastering, podcast production, brand video, and photography for artists and businesses.",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Professional Music & Media Production Nigeria",
        provider: { "@id": `${SITE_URL}/#organization` },
        serviceType: "Media Production",
        areaServed: "Nigeria",
        url: `${SITE_URL}/kreatives-hub`,
        description:
          "Professional music production studio and commercial media production services in Nigeria including audio engineering, mixing, mastering, podcast production, brand video production, and photography.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What music production services are available at The Kreative's Hub?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The Kreative's Hub offers music recording, mixing, mastering, audio engineering, beat production, vocal production, and artist development services. We work with funded artists, indie musicians, and commercial brands in Nigeria.",
            },
          },
          {
            "@type": "Question",
            name: "Does The Kreative's Hub do podcast production in Nigeria?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We offer full podcast production services including recording, editing, mixing, branding, and distribution strategy. Whether you're launching a new podcast or improving an existing one, our team handles all technical and creative aspects.",
            },
          },
          {
            "@type": "Question",
            name: "Does The Kreative's Hub offer brand video production or photography?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We produce brand videos, promotional content, event coverage, product photography, and social media visual assets for businesses and brands. Our studio is equipped with 4K and 8K video production equipment and professional lighting rigs.",
            },
          },
          {
            "@type": "Question",
            name: "What is the Young Dreamers program?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Young Dreamers is a free mentorship and development program from The Kreative's Hub for emerging young creatives in Nigeria. It provides structured mentorship from industry professionals, studio access, skill development workshops, and portfolio guidance. Applications are accepted through the online form.",
            },
          },
          {
            "@type": "Question",
            name: "How do I submit a project request to The Kreative's Hub?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Fill out the project request form on this page with your name, email, required service, and project details. Our creative team will review your submission and respond with a proposal within 48 hours.",
            },
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "The Kreative's Hub", item: `${SITE_URL}/kreatives-hub` },
        ],
      },
    ],
  },

  {
    path: "/rules-podcast",
    outDir: "rules-podcast",
    title: "The Rules Podcast | Strategic Business & Enterprise Leadership – Slice Enterprises",
    description:
      "The Rules Podcast is a strategic business and enterprise leadership podcast by Slice Enterprises. Long-form discourse on governance, institutional thinking, and scalable business systems for founders and executives.",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "PodcastSeries",
        name: "The Rules Podcast",
        url: `${SITE_URL}/rules-podcast`,
        description:
          "Strategic business podcast by Slice Enterprises exploring enterprise governance, institutional thinking, leadership systems, and the structural mechanics of building scalable companies.",
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "The Rules Podcast", item: `${SITE_URL}/rules-podcast` },
        ],
      },
    ],
  },

  {
    path: "/contact",
    outDir: "contact",
    title: "Contact Slice Enterprises | Get in Touch",
    description:
      "Contact Slice Enterprises to inquire about land investment in Nigeria, web development services, media production, or strategic partnerships. We respond within 48 hours.",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact Slice Enterprises",
        url: `${SITE_URL}/contact`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact` },
        ],
      },
    ],
  },
  {
    path: "/assessments/iied-research-visibility-assessment.pdf",
    outDir: "assessments",
    outFile: "iied-research-visibility-assessment.html",
    title: "Prepared for IIED | Vision Web Builders",
    description:
      "Research Visibility Assessment prepared for IIED by Vision Web Builders (Slice Enterprises).",
    schemas: [],
  },
];

// ─── HTML Injection Helpers ───────────────────────────────────────────────────

/**
 * Build the block of <script type="application/ld+json"> tags for a route.
 */
function buildSchemaBlock(schemas) {
  return schemas
    .map((schema) => `  <script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n  </script>`)
    .join("\n");
}

/**
 * Inject per-route metadata into the SPA shell HTML.
 *
 * Strategy:
 *  - Replace the generic <title> tag
 *  - Replace/insert the <meta name="description"> tag
 *  - Replace/insert the <link rel="canonical"> tag
 *  - Inject all JSON-LD schemas immediately before </head>
 *  - Update og:title, og:description, og:url, twitter:title, twitter:description
 */
function injectMetadata(html, route) {
  const canonicalUrl = `${SITE_URL}${route.path}`;
  const title = route.title;
  const description = route.description;
  const schemaBlock = buildSchemaBlock(route.schemas);

  let result = html;

  // Replace <title>
  result = result.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);

  // Replace meta description
  result = result.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(description)}" />`
  );

  // Replace canonical
  result = result.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );

  // Update og:title
  result = result.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeAttr(title)}" />`
  );

  // Update og:description
  result = result.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeAttr(description)}" />`
  );

  // Update og:url
  result = result.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );

  // Update twitter:title
  result = result.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`
  );

  // Update twitter:description
  result = result.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`
  );

  // Inject schema blocks right before </head>
  result = result.replace("</head>", `${schemaBlock}\n</head>`);

  return result;
}

function escapeAttr(str) {
  return str.replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function prerender() {
  const shellPath = join(DIST_DIR, "index.html");

  let shell;
  try {
    shell = await readFile(shellPath, "utf8");
  } catch {
    console.error("❌  dist/index.html not found. Run `npm run build` first.");
    process.exit(1);
  }

  console.log(`🔍  Prerendering ${routes.length} routes...`);

  for (const route of routes) {
    const html = injectMetadata(shell, route);

    if (route.outDir) {
      // e.g. dist/verified-property/index.html or dist/assessments/iied-research-visibility-assessment.html
      const dir = join(DIST_DIR, route.outDir);
      await mkdir(dir, { recursive: true });
      const filename = route.outFile || "index.html";
      await writeFile(join(dir, filename), html, "utf8");
    } else {
      // Root route — overwrite dist/index.html
      await writeFile(shellPath, html, "utf8");
    }

    console.log(`  ✓  ${route.path}`);
  }

  console.log(`✨  Prerender complete — ${routes.length} routes written.`);
}

prerender().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
