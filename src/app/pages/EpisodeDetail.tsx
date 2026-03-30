import { useParams, Link } from "react-router";
import {
  ArrowLeft, Clock, Calendar, Tag, Quote, Share2, Copy,
  Twitter, MessageCircle, ExternalLink,
} from "lucide-react";
import { episodes } from "../data/mock-data";
import { SEO } from "../components/SEO";
import { toast, Toaster } from "sonner";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });
}

function toIsoDuration(durationText: string) {
  const minutesMatch = durationText.match(/(\d+)\s*min/i);
  if (minutesMatch) {
    return `PT${minutesMatch[1]}M`;
  }
  return "PT0M";
}

export function EpisodeDetail() {
  const { id } = useParams();
  const episode = episodes.find((ep) => ep.id === id);
  const currentIndex = episodes.findIndex((ep) => ep.id === id);
  const prevEpisode = currentIndex < episodes.length - 1 ? episodes[currentIndex + 1] : null;
  const nextEpisode = currentIndex > 0 ? episodes[currentIndex - 1] : null;

  if (!episode) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-foreground mb-4" style={{ fontSize: "24px", fontWeight: 600 }}>Episode Not Found</h1>
          <Link to="/rules-podcast" className="text-gold hover:text-gold-light transition-colors" style={{ fontSize: "14px" }}>
            Back to Episodes
          </Link>
        </div>
      </div>
    );
  }

  const shareUrl = `https://sliceincorporated.site/rules-podcast/${episode.id}`;

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success("Link copied to clipboard");
  };

  return (
    <div>
      <Toaster position="top-right" theme="dark" />
      <SEO
        title={`${episode.title} | The Rules Podcast – Slice Enterprises`}
        description={episode.description.slice(0, 160)}
        canonical={`/rules-podcast/${episode.id}`}
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "PodcastEpisode",
            "name": episode.title,
            "description": episode.description,
            "url": `https://sliceincorporated.site/rules-podcast/${episode.id}`,
            "datePublished": episode.date,
            "duration": toIsoDuration(episode.duration),
            "episodeNumber": episode.number,
            "keywords": episode.tags.join(", "),
            "publisher": {
              "@id": "https://sliceincorporated.site/#organization"
            },
            "partOfSeries": {
              "@type": "PodcastSeries",
              "name": "The Rules Podcast",
              "url": "https://sliceincorporated.site/rules-podcast"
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
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": episode.title,
                "item": `https://sliceincorporated.site/rules-podcast/${episode.id}`
              }
            ]
          }
        ]}
      />

      {/* Breadcrumb */}
      <section className="bg-charcoal border-b border-gold/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to="/rules-podcast"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            style={{ fontSize: "13px" }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Episodes
          </Link>
        </div>
      </section>

      {/* Episode Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-10">
            <div className="flex items-center gap-4 text-muted-foreground mb-4 flex-wrap">
              <span className="text-gold" style={{ fontSize: "13px", fontWeight: 600 }}>
                SEASON {episode.season} — EPISODE {episode.number}
              </span>
              <span className="flex items-center gap-1" style={{ fontSize: "13px" }}>
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(episode.date)}
              </span>
              <span className="flex items-center gap-1" style={{ fontSize: "13px" }}>
                <Clock className="w-3.5 h-3.5" />
                {episode.duration}
              </span>
            </div>
            <h1
              className="text-foreground mb-6"
              style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)", fontWeight: 700, lineHeight: 1.2 }}
            >
              {episode.title}
            </h1>
            <div className="flex items-center gap-2 flex-wrap mb-6">
              {episode.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1.5 bg-gold/5 border border-gold/10 text-muted-foreground px-3 py-1"
                  style={{ fontSize: "12px", fontWeight: 500 }}
                >
                  <Tag className="w-3 h-3" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Audio Player Placeholder */}
          <div className="bg-charcoal border border-gold/10 p-6 mb-10">
            <div className="flex items-center gap-4">
              <button className="w-12 h-12 bg-gold flex items-center justify-center shrink-0 hover:bg-gold-light transition-colors">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-navy-brand fill-current">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </button>
              <div className="flex-1">
                <div className="h-1.5 bg-navy rounded-full overflow-hidden">
                  <div className="h-full w-0 bg-gold rounded-full" />
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-muted-foreground" style={{ fontSize: "12px" }}>0:00</span>
                  <span className="text-muted-foreground" style={{ fontSize: "12px" }}>{episode.duration}</span>
                </div>
              </div>
            </div>
            <p className="text-muted-foreground/50 text-center mt-4" style={{ fontSize: "12px" }}>
              Audio player — Connect your podcast hosting platform to enable playback
            </p>
          </div>

          {/* Description */}
          <div className="mb-10">
            <h2 className="text-foreground mb-4" style={{ fontSize: "18px", fontWeight: 600 }}>About This Episode</h2>
            <div className="w-12 h-0.5 bg-gold mb-6" />
            <p className="text-muted-foreground" style={{ fontSize: "15px", lineHeight: "1.9" }}>
              {episode.description}
            </p>
          </div>

          {/* Show Notes */}
          <div className="mb-10">
            <h2 className="text-foreground mb-4" style={{ fontSize: "18px", fontWeight: 600 }}>Show Notes</h2>
            <div className="w-12 h-0.5 bg-gold mb-6" />
            <div className="bg-charcoal border border-gold/10 p-6">
              <p className="text-muted-foreground" style={{ fontSize: "14px", lineHeight: "1.8" }}>
                {episode.showNotes}
              </p>
            </div>
          </div>

          {/* Quotes */}
          {episode.quotes.length > 0 && (
            <div className="mb-10">
              <h2 className="text-foreground mb-4" style={{ fontSize: "18px", fontWeight: 600 }}>Key Insights</h2>
              <div className="w-12 h-0.5 bg-gold mb-6" />
              <div className="space-y-4">
                {episode.quotes.map((quote, idx) => (
                  <div key={idx} className="flex items-start gap-4 bg-charcoal border border-gold/10 p-6">
                    <Quote className="w-5 h-5 text-gold/40 shrink-0 mt-0.5" />
                    <p className="text-foreground/90 italic" style={{ fontSize: "15px", lineHeight: "1.7" }}>
                      "{quote}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Share */}
          <div className="mb-10">
            <h2 className="text-foreground mb-4" style={{ fontSize: "18px", fontWeight: 600 }}>Share This Episode</h2>
            <div className="w-12 h-0.5 bg-gold mb-6" />
            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={copyLink}
                className="flex items-center gap-2 bg-charcoal border border-gold/10 text-muted-foreground hover:text-foreground px-4 py-2.5 transition-colors"
                style={{ fontSize: "13px" }}
              >
                <Copy className="w-4 h-4" />
                Copy Link
              </button>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(episode.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-charcoal border border-gold/10 text-muted-foreground hover:text-foreground px-4 py-2.5 transition-colors"
                style={{ fontSize: "13px" }}
              >
                <Twitter className="w-4 h-4" />
                Twitter
              </a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${episode.title} — ${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-charcoal border border-gold/10 text-muted-foreground hover:text-foreground px-4 py-2.5 transition-colors"
                style={{ fontSize: "13px" }}
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="border-t border-gold/10 pt-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevEpisode && (
                <Link
                  to={`/rules-podcast/${prevEpisode.id}`}
                  className="bg-charcoal border border-gold/10 hover:border-gold/25 p-5 transition-colors group"
                >
                  <p className="text-muted-foreground mb-2" style={{ fontSize: "12px", letterSpacing: "0.05em" }}>PREVIOUS</p>
                  <p className="text-foreground group-hover:text-gold transition-colors" style={{ fontSize: "14px", fontWeight: 500 }}>
                    {prevEpisode.title}
                  </p>
                </Link>
              )}
              {nextEpisode && (
                <Link
                  to={`/rules-podcast/${nextEpisode.id}`}
                  className="bg-charcoal border border-gold/10 hover:border-gold/25 p-5 transition-colors group text-right"
                >
                  <p className="text-muted-foreground mb-2" style={{ fontSize: "12px", letterSpacing: "0.05em" }}>NEXT</p>
                  <p className="text-foreground group-hover:text-gold transition-colors" style={{ fontSize: "14px", fontWeight: 500 }}>
                    {nextEpisode.title}
                  </p>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
