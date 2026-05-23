import { RoomCard } from "@/components/RoomCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SAMPLE_ROOMS } from "@/lib/backend";
import type { RoomType } from "@/types";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";

const FILTERS: { label: string; value: "all" | RoomType }[] = [
  { label: "All Rooms", value: "all" },
  { label: "Standard", value: "standard" },
  { label: "Deluxe", value: "deluxe" },
  { label: "Suite", value: "suite" },
  { label: "Penthouse", value: "penthouse" },
];

const SORT_OPTIONS = [
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Name A–Z", value: "name_asc" },
];

export default function Rooms() {
  const [activeFilter, setActiveFilter] = useState<"all" | RoomType>("all");
  const [sortBy, setSortBy] = useState("price_asc");
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  const filtered = SAMPLE_ROOMS.filter(
    (r) => activeFilter === "all" || r.type === activeFilter,
  )
    .filter((r) => !showAvailableOnly || r.available)
    .sort((a, b) => {
      if (sortBy === "price_asc") return a.pricePerNight - b.pricePerNight;
      if (sortBy === "price_desc") return b.pricePerNight - a.pricePerNight;
      return a.name.localeCompare(b.name);
    });

  return (
    <div data-ocid="rooms.page">
      {/* Page Header */}
      <section className="bg-card border-b border-border py-14">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-primary font-body mb-2">
            Accommodations
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Rooms & Suites
          </h1>
          <p className="text-muted-foreground font-body max-w-xl mx-auto leading-relaxed">
            Choose from our collection of thoughtfully designed rooms and suites
            — each a sanctuary of comfort, style, and impeccable service.
          </p>
        </div>
      </section>

      {/* Filters & Sort */}
      <section
        className="sticky top-16 z-40 bg-card/90 backdrop-blur-sm border-b border-border py-4 shadow-welcome"
        data-ocid="rooms.filters.section"
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Type filters */}
            <fieldset
              className="flex flex-wrap gap-2 border-0 p-0 m-0"
              aria-label="Filter rooms by type"
            >
              <legend className="sr-only">Filter rooms by type</legend>
              {FILTERS.map(({ label, value }) => (
                <Button
                  key={value}
                  variant={activeFilter === value ? "default" : "outline"}
                  size="sm"
                  className={`font-body text-xs tracking-wide transition-smooth ${
                    activeFilter === value
                      ? "gradient-warm text-primary-foreground border-0"
                      : "border-border hover:border-primary hover:text-primary"
                  }`}
                  onClick={() => setActiveFilter(value)}
                  data-ocid={`rooms.filter.${value}.tab`}
                >
                  {label}
                </Button>
              ))}
            </fieldset>

            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 text-sm text-muted-foreground font-body cursor-pointer">
                <input
                  type="checkbox"
                  checked={showAvailableOnly}
                  onChange={(e) => setShowAvailableOnly(e.target.checked)}
                  className="accent-primary"
                  data-ocid="rooms.available_only.checkbox"
                />
                Available only
              </label>
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm font-body bg-card border border-border rounded-md px-3 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  data-ocid="rooms.sort.select"
                >
                  {SORT_OPTIONS.map(({ label, value }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <p className="text-sm text-muted-foreground font-body">
              Showing{" "}
              <span className="text-foreground font-semibold">
                {filtered.length}
              </span>{" "}
              of{" "}
              <span className="text-foreground font-semibold">
                {SAMPLE_ROOMS.length}
              </span>{" "}
              accommodations
            </p>
            {activeFilter !== "all" && (
              <Badge
                variant="secondary"
                className="font-body text-xs capitalize"
              >
                {activeFilter}
                <button
                  type="button"
                  onClick={() => setActiveFilter("all")}
                  className="ml-2 hover:text-destructive transition-colors"
                  aria-label="Clear filter"
                >
                  ×
                </button>
              </Badge>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20" data-ocid="rooms.empty_state">
              <p className="font-display text-xl text-foreground mb-2">
                No rooms match your filters
              </p>
              <p className="text-muted-foreground font-body mb-6">
                Try adjusting your filters to see more options.
              </p>
              <Button
                onClick={() => {
                  setActiveFilter("all");
                  setShowAvailableOnly(false);
                }}
                variant="outline"
                className="font-body"
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              data-ocid="rooms.list"
            >
              {filtered.map((room, i) => (
                <RoomCard key={room.id} room={room} index={i + 1} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
