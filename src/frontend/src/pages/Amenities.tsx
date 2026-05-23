import { AmenityCard } from "@/components/AmenityCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SAMPLE_AMENITIES } from "@/lib/backend";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Clock, Star } from "lucide-react";

const CATEGORIES = [
  "All",
  "Wellness",
  "Fitness",
  "Dining",
  "Technology",
  "Transport",
  "Services",
];

const HIGHLIGHTS = [
  {
    title: "Open Daily",
    detail: "Most amenities available 6 AM – 11 PM. Pool & Fitness 24/7.",
    icon: Clock,
  },
  {
    title: "Complimentary for Guests",
    detail:
      "WiFi, parking, fitness center, and pool access included with every stay.",
    icon: Star,
  },
  {
    title: "Spa by Appointment",
    detail:
      "Reserve spa treatments in advance. In-room treatments available on request.",
    icon: Star,
  },
];

import { useState } from "react";

export default function Amenities() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = SAMPLE_AMENITIES.filter(
    (a) => activeCategory === "All" || a.category === activeCategory,
  );

  return (
    <div data-ocid="amenities.page">
      {/* Header */}
      <section className="bg-card border-b border-border py-14">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-primary font-body mb-2">
            Hotel Services
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Amenities & Services
          </h1>
          <p className="text-muted-foreground font-body max-w-xl mx-auto leading-relaxed">
            Every detail at Grand Stay is curated to elevate your experience —
            from wellness and dining to technology and personalized service.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section
        className="bg-muted/25 border-b border-border py-10"
        data-ocid="amenities.highlights.section"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HIGHLIGHTS.map(({ title, detail, icon: Icon }) => (
              <Card
                key={title}
                className="border-border shadow-welcome bg-card"
              >
                <CardContent className="p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg gradient-warm flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-foreground mb-1">
                      {title}
                    </p>
                    <p className="text-xs text-muted-foreground font-body leading-relaxed">
                      {detail}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section
        className="sticky top-16 z-40 bg-card/90 backdrop-blur-sm border-b border-border py-4 shadow-welcome"
        data-ocid="amenities.filters.section"
      >
        <div className="container mx-auto px-4">
          <fieldset
            className="flex flex-wrap gap-2 border-0 p-0 m-0"
            aria-label="Filter amenities by category"
          >
            <legend className="sr-only">Filter amenities by category</legend>
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                size="sm"
                variant={activeCategory === cat ? "default" : "outline"}
                className={`font-body text-xs tracking-wide transition-smooth ${
                  activeCategory === cat
                    ? "gradient-warm text-primary-foreground border-0"
                    : "border-border hover:border-primary hover:text-primary"
                }`}
                onClick={() => setActiveCategory(cat)}
                data-ocid={`amenities.filter.${cat.toLowerCase()}.tab`}
              >
                {cat}
              </Button>
            ))}
          </fieldset>
        </div>
      </section>

      {/* Grid */}
      <section className="py-12 bg-background" data-ocid="amenities.list">
        <div className="container mx-auto px-4">
          {filtered.length === 0 ? (
            <div
              className="text-center py-20"
              data-ocid="amenities.empty_state"
            >
              <p className="font-display text-xl text-foreground mb-2">
                No amenities in this category
              </p>
              <Button
                onClick={() => setActiveCategory("All")}
                variant="outline"
                className="font-body mt-4"
              >
                Show All
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((amenity, i) => (
                <AmenityCard key={amenity.id} amenity={amenity} index={i + 1} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Pool feature banner */}
      <section
        className="py-20 bg-muted/25 border-t border-border"
        data-ocid="amenities.cta.section"
      >
        <div className="container mx-auto px-4">
          <div className="relative rounded-2xl overflow-hidden shadow-elevated">
            <img
              src="/assets/generated/hotel-pool.dim_800x600.jpg"
              alt="Grand Stay rooftop infinity pool"
              className="w-full h-72 object-cover"
            />
            <div className="absolute inset-0 gradient-hero-overlay flex items-end p-8">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-primary-foreground mb-2">
                  Exclusive Pool Access for All Guests
                </h3>
                <p className="text-primary-foreground/80 font-body mb-5 max-w-md">
                  Our rooftop infinity pool is complimentary for all registered
                  guests. Towels, sunscreen, and refreshments included.
                </p>
                <Link
                  to="/booking"
                  data-ocid="amenities.cta.book.primary_button"
                >
                  <Button className="gradient-warm text-primary-foreground font-body tracking-wide shadow-welcome hover:shadow-luxury transition-smooth">
                    Reserve Your Stay
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
