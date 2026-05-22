import { Link } from "react-router";
import { useState, useRef } from "react";
import { Clock, Calendar, Tag, ArrowRight, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { SEO } from "../components/SEO";
import { episodes, IMAGES } from "../data/mock-data";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Reveal } from "../components/Reveal";
import { SmashText } from "../components/SmashText";
import { SpeedRampText } from "../components/SpeedRampText";
import { LetterTrail } from "../components/LetterTrail";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });
}

export function RulesPodcast() {
  const latestEpisode = episodes[0];
  const archiveEpisodes = episodes.slice(1);

  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    const scrollPosition = container.scrollLeft + container.clientWidth / 2;
    
    let closestIndex = 0;
    let minDistance = Infinity;
    
    Array.from(container.children).forEach((child, index) => {
      const el = child as HTMLElement;
      const childCenter = el.offsetLeft + el.clientWidth / 2;
      const distance = Math.abs(scrollPosition - childCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    if (activeIndex !== closestIndex) {
        setActiveIndex(closestIndex);
    }
  };

  const scrollCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    // Scroll by ~80% of container width to show the next item peeking slightly
    const scrollAmount = container.clientWidth * 0.8;
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth"
    });
  };

  const scrollToIndex = (index: number) => {
     if (!carouselRef.current) return;
     const container = carouselRef.current;
     const child = container.children[index] as HTMLElement;
     if (child) {
        const scrollLeft = child.offsetLeft - (container.clientWidth / 2) + (child.clientWidth / 2);
        container.scrollTo({
           left: scrollLeft,
           behavior: 'smooth'
        });
     }
  };

  return (
    <div>
      <LetterTrail />
      <SEO
        title="Strategic Business Podcast | The Rules Podcast – Slice Enterprises"
        description="The Rules Podcast is a strategic business podcast and enterprise leadership platform featuring long-form discourse on institutional thinking, governance systems, and scalable business architecture for founders and enterprise operators."
        canonical="/rules-podcast"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "PodcastSeries",
            "name": "The Rules Podcast",
            "description": "A strategic business podcast and enterprise leadership platform exploring institutional thinking, governance systems, and scalable business architecture.",
            "url": "https://sliceincorporated.site/rules-podcast",
            "isPartOf": {
              "@id": "https://sliceincorporated.site/#website"
            },
            "hasPart": episodes.map((episode) => ({
              "@type": "PodcastEpisode",
              "name": episode.title,
              "url": `https://sliceincorporated.site/rules-podcast/${episode.id}`
            })),
            "author": {
              "@type": "Person",
              "name": "Onovo Michael"
            },
            "publisher": {
              "@id": "https://sliceincorporated.site/#organization"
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
                "name": "The Rules Podcast",
                "item": "https://sliceincorporated.site/rules-podcast"
              }
            ]
          }
        ]}
      />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={IMAGES.podcast}
            alt="The Rules Podcast — strategic enterprise and leadership discourse by Slice Enterprises"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/70 to-navy" />
        </div>
        <Reveal className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" delay={60}>
          <div
            className="text-gold tracking-widest mb-4 flex items-center min-h-[24px]"
            style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.3em", textTransform: "uppercase" }}
          >
            <SpeedRampText
              phrases={[
                "JUST ANOTHER PODCAST...",
                "GENERIC BUSINESS TALK...",
                "MOTIVATIONAL FLUFF...",
                "THE RULES PODCAST"
              ]}
            />
          </div>
          <h1
            className="text-foreground max-w-3xl"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.2 }}
          >
            <SmashText 
              initialText="HUSTLE CULTURE & TACTICS"
              finalText={
                <>
                  Strategic Enterprise &
                  <br className="hidden lg:block space-y-2" />
                  <span className="text-gold"> Leadership Podcast</span>
                </>
              }
            />
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl" style={{ fontSize: "16px", lineHeight: "1.8" }}>
            Long-form discourse on entrepreneurship strategy, institutional thinking, governance and scale,
            and the structural mechanics of building and operating enterprises for long-term growth.
          </p>
        </Reveal>
      </section>

      {/* Latest Episode */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p
              className="text-gold tracking-widest mb-8"
              style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.2em" }}
            >
              LATEST EPISODE
            </p>
          </Reveal>

          <Reveal delay={80}>
            <Link
            to={`/rules-podcast/${latestEpisode.id}`}
            className="group division-card grid grid-cols-1 lg:grid-cols-2 gap-0 bg-charcoal border border-gold/10 hover:border-gold/25 transition-all duration-300 overflow-hidden"
          >
            <div className="aspect-[16/10] lg:aspect-auto overflow-hidden">
              <ImageWithFallback
                src={latestEpisode.image}
                alt={latestEpisode.title}
                className="division-card__bg w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <div className="division-card__line mb-4" />
              <div className="flex items-center gap-4 text-muted-foreground mb-4">
                <span className="text-gold" style={{ fontSize: "12px", fontWeight: 600 }}>
                  S{latestEpisode.season} E{latestEpisode.number}
                </span>
                <span className="flex items-center gap-1" style={{ fontSize: "13px" }}>
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(latestEpisode.date)}
                </span>
                <span className="flex items-center gap-1" style={{ fontSize: "13px" }}>
                  <Clock className="w-3.5 h-3.5" />
                  {latestEpisode.duration}
                </span>
              </div>
              <h2 className="text-foreground mb-4" style={{ fontSize: "24px", fontWeight: 600 }}>
                {latestEpisode.title}
              </h2>
              <p className="text-muted-foreground mb-6" style={{ fontSize: "15px", lineHeight: "1.7" }}>
                {latestEpisode.description}
              </p>
              {latestEpisode.quotes[0] && (
                <div className="border-l-2 border-gold/30 pl-4 mb-6">
                  <p className="text-foreground/80 italic" style={{ fontSize: "14px", lineHeight: "1.6" }}>
                    "{latestEpisode.quotes[0]}"
                  </p>
                </div>
              )}
              <div className="flex items-center gap-2 text-gold group-hover:text-gold-light transition-colors" style={{ fontSize: "14px", fontWeight: 500 }}>
                Listen & Read
                <ArrowRight className="division-card__arrow w-4 h-4" />
              </div>
            </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Archive */}
      <section className="py-16 md:py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="ARCHIVE"
              title="Episode Library"
              description="Browse the complete archive of strategic discourse episodes. Each episode features show notes, key insights, and long-form analysis designed for founders and enterprise leaders."
            />
          </Reveal>

          <div className="mt-12 relative w-full">
            <style>{`
              .hide-scroll::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            <div 
              ref={carouselRef}
              onScroll={handleScroll}
              className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory pb-4 hide-scroll"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {archiveEpisodes.map((episode, index) => (
                <div key={episode.id} className="shrink-0 w-[90%] md:w-[600px] lg:w-[650px] snap-center flex">
                  <Reveal delay={index * 100} className="w-full flex">
                    <Link
                      to={`/rules-podcast/${episode.id}`}
                      className="group division-card flex flex-col md:flex-row gap-6 bg-navy border border-gold/10 hover:border-gold/25 p-6 transition-all duration-300 w-full"
                    >
                      <div className="shrink-0 w-full md:w-48 aspect-[16/10] md:aspect-square overflow-hidden">
                        <ImageWithFallback
                          src={episode.image}
                          alt={episode.title}
                          className="division-card__bg w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="division-card__line mb-3" />
                        <div className="flex items-center gap-3 text-muted-foreground mb-3 flex-wrap">
                          <span className="text-gold" style={{ fontSize: "12px", fontWeight: 600 }}>
                            S{episode.season} E{episode.number}
                          </span>
                          <span style={{ fontSize: "13px" }}>{formatDate(episode.date)}</span>
                          <span className="flex items-center gap-1" style={{ fontSize: "13px" }}>
                            <Clock className="w-3.5 h-3.5" />
                            {episode.duration}
                          </span>
                        </div>
                        <h3 className="text-foreground mb-2 group-hover:text-gold transition-colors" style={{ fontSize: "18px", fontWeight: 600 }}>
                          {episode.title}
                        </h3>
                        <p className="text-muted-foreground mb-4 line-clamp-2" style={{ fontSize: "14px", lineHeight: "1.7" }}>
                          {episode.description}
                        </p>
                        <div className="flex items-center gap-2 flex-wrap mt-auto">
                          {episode.tags.map((tag) => (
                            <span
                              key={tag}
                              className="flex items-center gap-1 bg-gold/5 border border-gold/10 text-muted-foreground px-2.5 py-1"
                              style={{ fontSize: "11px", fontWeight: 500 }}
                            >
                              <Tag className="w-3 h-3" />
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-center gap-4 mt-8 pb-4">
              <button 
                onClick={() => scrollCarousel("left")}
                className="p-2.5 rounded-full bg-navy border border-gold/10 hover:border-gold/30 text-muted-foreground hover:text-gold transition-colors"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-navy border border-gold/10">
                {archiveEpisodes.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => scrollToIndex(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeIndex === i ? "w-7 bg-gold" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>

              <button 
                onClick={() => scrollCarousel("right")}
                className="p-2.5 rounded-full bg-navy border border-gold/10 hover:border-gold/30 text-muted-foreground hover:text-gold transition-colors"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Quotes */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="INSIGHTS"
              title="From the Archive"
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {episodes.slice(0, 3).map((ep) => (
              ep.quotes[0] && (
                <Reveal key={ep.id} delay={(ep.number - 1) * 100}>
                <div className="division-card bg-charcoal border border-gold/10 p-8">
                  <div className="division-card__line mb-4" />
                  <Quote className="w-6 h-6 text-gold/30 mb-4" />
                  <p className="text-foreground/90 italic mb-6" style={{ fontSize: "15px", lineHeight: "1.7" }}>
                    "{ep.quotes[0]}"
                  </p>
                  <div className="border-t border-gold/10 pt-4">
                    <p className="text-muted-foreground" style={{ fontSize: "13px" }}>
                      Episode {ep.number} — {ep.title}
                    </p>
                  </div>
                </div>
                </Reveal>
              )
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
