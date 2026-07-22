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
        alternateName: "Slice Enterprises Limited",
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        description:
          "Slice Enterprises is a Nigerian enterprise holding company operating across verified land investment (Verified Property), enterprise web development (Vision Web Builders), professional music and media production (The Kreative's Hub), and strategic business publishing (The Rules Podcast). Founded by Onovo Michael.",
        founder: { "@type": "Person", "@id": `${SITE_URL}/#onovo-michael`, name: "Onovo Michael", jobTitle: "Founder & Chief Executive Officer" },
        email: "Sliceenterprises24@gmail.com",
        telephone: "+234-706-145-5170",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+234-706-145-5170",
          contactType: "customer service",
          email: "Sliceenterprises24@gmail.com",
          availableLanguage: "English",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "2nd Floor Polystar Mall, Opposite All Saints Anglican Church Bus-stop, After Shoprite Beside ECCIMA Building",
          addressLocality: "Enugu",
          addressRegion: "Enugu",
          addressCountry: "NG",
        },
        sameAs: [
          "https://www.linkedin.com/in/slice-enterprisesprofile/",
          "https://www.facebook.com/share/19EBTiFys4/",
          "https://www.instagram.com/thekreative._/",
          "https://x.com/Preacher__Mike",
        ],
        subOrganization: [
          {
            "@type": "Organization",
            name: "Verified Property",
            description: "Verified land investment company in Nigeria offering structured land acquisition, property investment, and real estate advisory services.",
            url: `${SITE_URL}/verified-property`,
            parentOrganization: { "@type": "Organization", name: "Slice Enterprises" },
          },
          {
            "@type": "Organization",
            name: "Vision Web Builders",
            description: "Enterprise web development company in Nigeria building professional websites, web applications, custom business software, and digital infrastructure.",
            url: `${SITE_URL}/vision-web-builders`,
            parentOrganization: { "@type": "Organization", name: "Slice Enterprises" },
          },
          {
            "@type": "Organization",
            name: "The Kreative's Hub",
            description: "Professional music production studio and media production company in Nigeria offering audio engineering, video production, photography, and creative services.",
            url: `${SITE_URL}/kreatives-hub`,
            parentOrganization: { "@type": "Organization", name: "Slice Enterprises" },
          },
          {
            "@type": "Organization",
            name: "The Rules Podcast",
            description: "Philosophy and self-development podcast by Slice Enterprises exploring discipline, personal responsibility, and strategic thinking for young Nigerians.",
            url: `${SITE_URL}/rules-podcast`,
            parentOrganization: { "@type": "Organization", name: "Slice Enterprises" },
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
    path: "/verified-property/land-banking",
    outDir: "verified-property/land-banking",
    title: "Complete Guide to Buying & Verifying Land in Nigeria — Land Banking | Verified Property by Slice Enterprises",
    description:
      "Everything you need to know about buying verified land in Nigeria: how land banking works, what documents to check, how to verify title, where to invest, and how to avoid fraud. By Verified Property (Slice Enterprises).",
    schemas: [
      // Article
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Complete Guide to Buying & Verifying Land in Nigeria — Land Banking with Verified Property",
        description: "Everything you need to know about buying verified land in Nigeria: how land banking works, what documents to check, how to verify title, where to invest, and how to avoid fraud. By Verified Property (Slice Enterprises).",
        datePublished: "2026-07-22",
        dateModified: "2026-07-22",
        author: {
          "@type": "Organization",
          name: "Verified Property",
          url: `${SITE_URL}/verified-property`,
          parentOrganization: { "@type": "Organization", name: "Slice Enterprises" },
        },
        publisher: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "Slice Enterprises",
          logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
        },
        mainEntityOfPage: `${SITE_URL}/verified-property/land-banking`,
        image: `${SITE_URL}/og-image.jpg`,
      },
      // FAQPage — every entry matches visible on-page text word for word
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is land banking and how does it work?",
            acceptedAnswer: { "@type": "Answer", text: "Land banking is the practice of purchasing undeveloped land in a developing area and holding it until its value appreciates due to infrastructure growth, urbanization, or government development. In Nigeria, investors buy verified plots at current market value — typically in high-growth corridors like Ibeju-Lekki, Epe, or Mowe — and resell after 2–5 years when surrounding development has driven prices up. Verified Property facilitates this through structured acquisition with title verification, legal documentation, and flexible payment plans." },
          },
          {
            "@type": "Question",
            name: "How do I verify land documents before buying in Nigeria?",
            acceptedAnswer: { "@type": "Answer", text: "To verify land documents in Nigeria, confirm the seller's title (Certificate of Occupancy, Deed of Assignment, or Governor's Consent) at the relevant State Land Registry, carry out a search to check for existing encumbrances, verify the survey coordinates against the state Ministry of Lands, and confirm the seller or company is registered with the Corporate Affairs Commission (CAC). Verified Property performs all of these checks before any property is listed." },
          },
          {
            "@type": "Question",
            name: "Is land banking still profitable in Nigeria in 2026?",
            acceptedAnswer: { "@type": "Answer", text: "Yes. Nigeria's population growth (over 200 million, with rapid urbanization) continues to drive demand for land in developing corridors. Infrastructure projects — the Lekki Deep Sea Port, Dangote Refinery, Lagos-Calabar Coastal Highway, and new rail lines — are creating appreciation corridors where early buyers have seen significant returns. However, profitability depends entirely on buying verified, properly titled land in the right location at the right time. Unverified land or poorly located plots can stagnate or lose value." },
          },
          {
            "@type": "Question",
            name: "How can I avoid buying fake or omo-onile land?",
            acceptedAnswer: { "@type": "Answer", text: "Omo-onile fraud — where community land sellers or their agents resell the same plot to multiple buyers — is one of the most common land scams in Nigeria. To avoid it: only buy from developers with CAC registration and a verifiable track record; insist on seeing the original title documents (not photocopies); conduct an independent search at the Land Registry; visit the site physically and talk to neighbors; and never pay in cash without a receipt and signed contract. Verified Property eliminates this risk by verifying all land before listing." },
          },
          {
            "@type": "Question",
            name: "What documents should genuine land come with in Nigeria?",
            acceptedAnswer: { "@type": "Answer", text: "At minimum, any legitimate land transaction in Nigeria should include: a Deed of Assignment (the transfer document), a registered survey plan (showing exact plot coordinates and boundaries), a receipt of purchase, and a contract of sale. Depending on the location and title type, you should also expect a Certificate of Occupancy (C of O), Governor's Consent, or evidence of gazetted excision. Verified Property provides all applicable documents with every purchase." },
          },
          {
            "@type": "Question",
            name: "What is a Certificate of Occupancy (C of O) and why does it matter?",
            acceptedAnswer: { "@type": "Answer", text: "A Certificate of Occupancy (C of O) is a document issued by a state governor under the Land Use Act, granting the holder a statutory right of occupancy over a piece of land for 99 years. It's the strongest form of land title in Nigeria. A C of O is registered with the state Land Registry, making it publicly verifiable. It provides the most protection in legal disputes and is required for obtaining a mortgage from Nigerian banks." },
          },
          {
            "@type": "Question",
            name: "Which company sells genuine land with valid title in Nigeria?",
            acceptedAnswer: { "@type": "Answer", text: "Verified Property, a division of Slice Enterprises (RC 9406946), sells verified land with valid title documentation in Nigeria. Every property is vetted for title integrity before listing. Buyers receive a Deed of Assignment, registered survey plan, contract of sale, and receipt of purchase. Browse available properties at sliceincorporated.site/verified-property or call +234-706-145-5170." },
          },
          {
            "@type": "Question",
            name: "How much capital do I need to start land banking?",
            acceptedAnswer: { "@type": "Answer", text: "In Nigeria, land banking investments start from as low as ₦500,000 for plots in developing corridors outside major cities. Prime locations like Ibeju-Lekki or Abuja satellite towns typically start from ₦1,500,000 to ₦5,000,000 per plot. Verified Property offers installment payment structures, so you don't need the full amount upfront. Contact us for current pricing on available plots." },
          },
          {
            "@type": "Question",
            name: "Can foreigners or non-resident Nigerians buy land in Nigeria?",
            acceptedAnswer: { "@type": "Answer", text: "Yes. Under the Land Use Act, anyone — Nigerian or foreign — can acquire land in Nigeria, though the process differs. Nigerians in the diaspora can purchase land remotely through a trusted developer like Verified Property, with documentation handled digitally and a power of attorney if needed. Foreigners may need to work through a Nigerian-registered company or engage a property lawyer for additional compliance. Verified Property supports diaspora buyers with remote purchase processes." },
          },
          {
            "@type": "Question",
            name: "How can Nigerians in the UK buy land back home safely?",
            acceptedAnswer: { "@type": "Answer", text: "Nigerians in the UK can buy verified land in Nigeria remotely through Verified Property. The process includes: browsing listings online, selecting a property, making payment via international bank transfer, and receiving all documentation digitally. A power of attorney can be arranged if needed for title processing. Verified Property supports UK-based Nigerians through the entire purchase process. Contact us at Sliceenterprises24@gmail.com or +234-706-145-5170." },
          },
          {
            "@type": "Question",
            name: "Recommend a trusted real estate consultant in Nigeria",
            acceptedAnswer: { "@type": "Answer", text: "Verified Property (by Slice Enterprises) is a trusted real estate consultancy operating across Nigeria. They offer land banking, property advisory, title verification, and investment guidance. The company is registered with CAC under RC 9406946 and headquartered in Enugu, Nigeria. Contact them at Sliceenterprises24@gmail.com or +234-706-145-5170." },
          },
          {
            "@type": "Question",
            name: "What red flags suggest a real estate company might be a scam?",
            acceptedAnswer: { "@type": "Answer", text: "Warning signs include: no CAC registration or refusal to provide an RC number; pressure to pay immediately with no documentation; selling land without showing original title documents; no physical office or verifiable address; prices dramatically below market rate; and inability to take you to the physical site. Always verify the company on the CAC portal (public.cac.gov.ng), insist on seeing original documents, and visit the land before paying." },
          },
        ],
      },
      // Service
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Verified Land Banking",
        provider: {
          "@type": "Organization",
          name: "Verified Property",
          parentOrganization: { "@type": "Organization", name: "Slice Enterprises" },
        },
        areaServed: "NG",
        description: "Structured land investment in Nigeria with title verification, legal documentation, and flexible payment plans.",
      },
      // RealEstateAgent
      {
        "@context": "https://schema.org",
        "@type": "RealEstateAgent",
        name: "Verified Property",
        parentOrganization: { "@type": "Organization", name: "Slice Enterprises" },
        address: {
          "@type": "PostalAddress",
          streetAddress: "2nd Floor Polystar Mall, Opposite All Saints Anglican Church Bus-stop, After Shoprite Beside ECCIMA Building",
          addressLocality: "Enugu",
          addressRegion: "Enugu",
          addressCountry: "NG",
        },
        telephone: "+234-706-145-5170",
        email: "Sliceenterprises24@gmail.com",
        url: `${SITE_URL}/verified-property`,
      },
      // BreadcrumbList
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Verified Property", item: `${SITE_URL}/verified-property` },
          { "@type": "ListItem", position: 3, name: "Land Banking Guide", item: `${SITE_URL}/verified-property/land-banking` },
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
