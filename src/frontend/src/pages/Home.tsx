import { RoomCard } from "@/components/RoomCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SAMPLE_ROOMS } from "@/lib/backend";
import { Link } from "@tanstack/react-router";
import {
  Award,
  Calendar,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  Star,
  Users,
} from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Alexandra Laurent",
    role: "Travel Blogger",
    rating: 5,
    text: "Grand Stay exceeded every expectation. The suite was immaculate, the staff treated us like royalty, and the spa was transcendent. We will never stay anywhere else in the city.",
  },
  {
    name: "James & Priya Chen",
    role: "Anniversary Guests",
    rating: 5,
    text: "For our 10th anniversary, Grand Stay created an evening we will cherish forever. The rose petal turndown, private dinner on the terrace, and champagne — pure magic.",
  },
  {
    name: "Michael Ashford",
    role: "Business Traveler",
    rating: 5,
    text: "I stay at a different luxury hotel every week. Grand Stay is the only one that feels like home. The breakfast, the concierge team, and the fast WiFi make it a perfect base.",
  },
];

const STATS = [
  { value: "25+", label: "Years of Excellence", Icon: Award },
  { value: "120", label: "Luxury Rooms & Suites", Icon: Users },
  { value: "4.9", label: "Guest Satisfaction", Icon: Star },
  { value: "50K+", label: "Happy Guests Served", Icon: Calendar },
];

const featuredRooms = SAMPLE_ROOMS.filter((r) => r.featured).slice(0, 3);

export default function Home() {
  return (
    <div data-ocid="home.page">
      {/* ── Hero ── */}
      <section
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
        data-ocid="home.hero.section"
      >
        <img
          src="/assets/generated/hotel-hero.dim_1600x900.jpg"
          alt="Grand Stay Hotel exterior at golden hour"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero-overlay" />

        <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
          <Badge className="mb-6 bg-primary/20 text-primary-foreground border-primary/40 font-body text-xs tracking-widest uppercase backdrop-blur-sm">
            5-Star Luxury Hotel
          </Badge>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight text-balance">
            Where Every Stay Becomes a Memory
          </h1>
          <p className="text-lg text-primary-foreground/85 font-body mb-10 max-w-xl mx-auto leading-relaxed">
            Experience unparalleled luxury, timeless elegance, and warm
            hospitality at Grand Stay Hotel — your home away from home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking" data-ocid="home.hero.book_now.primary_button">
              <Button
                size="lg"
                className="gradient-warm text-primary-foreground shadow-elevated font-body tracking-wide text-base px-8 h-12 hover:opacity-90 transition-smooth"
              >
                Book Your Stay
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
            <Link
              to="/rooms"
              data-ocid="home.hero.explore_rooms.secondary_button"
            >
              <Button
                size="lg"
                variant="outline"
                className="bg-primary-foreground/10 border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/20 font-body tracking-wide text-base px-8 h-12 backdrop-blur-sm transition-smooth"
              >
                Explore Rooms
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-9 rounded-full border-2 border-primary-foreground/50 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 bg-primary-foreground/70 rounded-full" />
          </div>
        </div>
      </section>

      {/* ── Quick Booking Bar ── */}
      <section
        className="bg-card border-y border-border shadow-welcome py-6"
        data-ocid="home.quick_booking.section"
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-body">
                1 Grand Boulevard, Riviera Heights, CA
              </span>
            </div>
            <span className="hidden sm:block text-border">|</span>
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Phone className="w-4 h-4 text-primary" />
              <span className="font-body">+1 (800) 472-6387</span>
            </div>
            <span className="hidden sm:block text-border">|</span>
            <Link to="/booking" data-ocid="home.quick_booking.reserve.button">
              <Button
                size="sm"
                className="gradient-warm text-primary-foreground font-body tracking-wide"
              >
                Reserve Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section
        className="bg-muted/30 py-16 border-b border-border"
        data-ocid="home.stats.section"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map(({ value, label, Icon }) => (
              <div key={label} className="text-center">
                <div className="w-12 h-12 rounded-xl gradient-warm flex items-center justify-center mx-auto mb-3 shadow-welcome">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <p className="font-display text-3xl font-bold text-primary mb-1">
                  {value}
                </p>
                <p className="text-sm text-muted-foreground font-body">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Rooms ── */}
      <section
        className="py-20 bg-background"
        data-ocid="home.featured_rooms.section"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-primary font-body mb-2">
              Our Accommodations
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Exquisitely Curated Rooms
            </h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto leading-relaxed">
              From classic rooms to our legendary penthouse, every space is a
              sanctuary of refined comfort.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
            {featuredRooms.map((room, i) => (
              <RoomCard key={room.id} room={room} index={i + 1} />
            ))}
          </div>
          <div className="text-center">
            <Link to="/rooms" data-ocid="home.featured_rooms.view_all.button">
              <Button
                variant="outline"
                size="lg"
                className="font-body tracking-wide border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                View All Rooms & Suites
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── About / Brand Story ── */}
      <section
        className="py-20 bg-muted/25 border-y border-border"
        data-ocid="home.about.section"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-primary font-body mb-2">
                Our Story
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                25 Years of Timeless Hospitality
              </h2>
              <p className="text-muted-foreground font-body mb-4 leading-relaxed">
                Founded in 1999, Grand Stay Hotel has been welcoming guests from
                around the world with the same unwavering commitment to
                excellence. Our halls have seen royalty, celebrated artists, and
                distinguished dignitaries — all united by a love of genuine
                luxury.
              </p>
              <p className="text-muted-foreground font-body mb-8 leading-relaxed">
                Every detail — from the hand-selected floral arrangements to the
                carefully curated art collection — tells the story of a hotel
                that cares deeply about the art of hospitality.
              </p>
              <div className="flex gap-6">
                <div>
                  <p className="font-display text-2xl font-bold text-primary">
                    5★
                  </p>
                  <p className="text-xs text-muted-foreground font-body uppercase tracking-wide">
                    Forbes Rating
                  </p>
                </div>
                <div className="w-px bg-border" />
                <div>
                  <p className="font-display text-2xl font-bold text-primary">
                    AAA
                  </p>
                  <p className="text-xs text-muted-foreground font-body uppercase tracking-wide">
                    Diamond Award
                  </p>
                </div>
                <div className="w-px bg-border" />
                <div>
                  <p className="font-display text-2xl font-bold text-primary">
                    #1
                  </p>
                  <p className="text-xs text-muted-foreground font-body uppercase tracking-wide">
                    City's Best Hotel
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/hotel-pool.dim_800x600.jpg"
                alt="Grand Stay Hotel rooftop pool"
                className="rounded-2xl shadow-elevated w-full h-80 object-cover"
              />
              <div className="absolute -bottom-5 -left-5 bg-card rounded-xl shadow-elevated px-5 py-4 border border-border">
                <div className="flex items-center gap-2 mb-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-sm font-display font-semibold text-foreground">
                  Rated #1 in the City
                </p>
                <p className="text-xs text-muted-foreground font-body">
                  50,000+ verified reviews
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section
        className="py-20 bg-background"
        data-ocid="home.testimonials.section"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-primary font-body mb-2">
              Guest Reviews
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Stories From Our Guests
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map(({ name, role, rating, text }, i) => (
              <Card
                key={name}
                className="shadow-welcome border-border hover:shadow-luxury transition-smooth"
                data-ocid={`home.testimonials.item.${i + 1}`}
              >
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: rating }).map((_v, starIdx) => (
                      <Star
                        key={`${name}-star-${starIdx + 1}`}
                        className="w-4 h-4 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5 font-body italic">
                    "{text}"
                  </p>
                  <div>
                    <p className="text-sm font-semibold font-body text-foreground">
                      {name}
                    </p>
                    <p className="text-xs text-muted-foreground font-body">
                      {role}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section
        className="py-20 bg-muted/25 border-t border-border"
        data-ocid="home.cta.section"
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Ready for an Unforgettable Experience?
          </h2>
          <p className="text-muted-foreground font-body mb-8 max-w-lg mx-auto leading-relaxed">
            Reserve your suite today and step into a world of refined elegance.
            Best rate guaranteed when you book directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking" data-ocid="home.cta.book_now.primary_button">
              <Button
                size="lg"
                className="gradient-warm text-primary-foreground font-body tracking-wide text-base px-10 h-12 shadow-welcome hover:shadow-luxury transition-smooth"
              >
                Book Now — Best Rate Guaranteed
              </Button>
            </Link>
            <Link to="/contact" data-ocid="home.cta.contact.secondary_button">
              <Button
                size="lg"
                variant="outline"
                className="font-body tracking-wide text-base px-8 h-12 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                <Mail className="w-4 h-4 mr-2" />
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
