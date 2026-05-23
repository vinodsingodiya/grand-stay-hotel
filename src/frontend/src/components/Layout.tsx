import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Twitter,
  X,
} from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Rooms", to: "/rooms" },
  { label: "Booking", to: "/booking" },
  { label: "Amenities", to: "/amenities" },
  { label: "Contact", to: "/contact" },
] as const;

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { location } = useRouterState();
  const pathname = location.pathname;

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-luxury">
      <div className="container mx-auto px-4 h-18 flex items-center justify-between gap-6 py-3">
        {/* Logo */}
        <Link
          to="/"
          className="flex flex-col leading-tight shrink-0 group"
          data-ocid="nav.logo.link"
        >
          <span className="font-display text-xl font-bold text-primary tracking-widest uppercase transition-colors duration-200 group-hover:text-accent">
            Grand Stay
          </span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground font-body">
            Luxury Hotel
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.to;
            return (
              <Link
                key={link.label}
                to={link.to}
                className={`px-4 py-2 text-sm font-body tracking-wide transition-colors duration-200 rounded-md ${
                  isActive
                    ? "text-primary font-semibold bg-primary/8"
                    : "text-muted-foreground hover:text-primary hover:bg-muted/40"
                }`}
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block shrink-0">
          <Link to="/booking" data-ocid="nav.book_now.primary_button">
            <Button className="gradient-warm text-primary-foreground shadow-welcome hover:shadow-luxury transition-smooth font-body tracking-wide">
              Book Now
            </Button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          data-ocid="header.mobile_menu_toggle"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </Button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav
          className="md:hidden bg-card border-t border-border shadow-luxury"
          aria-label="Mobile navigation"
        >
          <div className="container mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.to;
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`block px-4 py-3 text-sm font-body tracking-wide rounded-md transition-colors duration-200 ${
                    isActive
                      ? "text-primary font-semibold bg-primary/8"
                      : "text-muted-foreground hover:text-primary hover:bg-muted/40"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2 pb-1">
              <Link
                to="/booking"
                onClick={() => setMobileMenuOpen(false)}
                data-ocid="nav.mobile.book_now.primary_button"
              >
                <Button className="w-full gradient-warm text-primary-foreground font-body tracking-wide">
                  Book Now
                </Button>
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  const footerLinks = {
    "Quick Links": [
      { label: "Home", to: "/" },
      { label: "Our Rooms", to: "/rooms" },
      { label: "Book a Stay", to: "/booking" },
      { label: "Amenities", to: "/amenities" },
    ],
    "Guest Services": [
      { label: "Contact Us", to: "/contact" },
      { label: "Special Requests", to: "/contact" },
      { label: "Events & Weddings", to: "/contact" },
      { label: "Corporate Rates", to: "/contact" },
    ],
  };

  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-display text-xl font-bold text-primary tracking-widest uppercase mb-1">
              Grand Stay
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4 font-body">
              Luxury Hotel & Resort
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">
              Where timeless elegance meets modern comfort. Your extraordinary
              stay begins the moment you arrive.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Twitter, label: "Twitter" },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-xs font-body font-semibold uppercase tracking-widest text-foreground mb-4">
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact info */}
          <div>
            <h4 className="text-xs font-body font-semibold uppercase tracking-widest text-foreground mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span className="text-sm text-muted-foreground leading-snug">
                  1 Grand Boulevard,
                  <br />
                  Riviera Heights, CA 90210
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">
                  +1 (800) 472-6387
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">
                  reservations@grandstay.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>
            © {year} Grand Stay Hotel. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex gap-4">
            <a
              href="/privacy"
              className="hover:text-primary transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="hover:text-primary transition-colors duration-200"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
