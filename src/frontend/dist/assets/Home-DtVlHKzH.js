import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, B as Button, M as MapPin, P as Phone, a as Mail } from "./index-D4w6fuFr.js";
import { R as RoomCard } from "./RoomCard-B3V9R0vv.js";
import { B as Badge } from "./badge-C4w5iFvT.js";
import { C as Card, a as CardContent, S as SAMPLE_ROOMS } from "./backend-CatUUp9Q.js";
import { C as ChevronRight } from "./chevron-right-CY2rywoX.js";
import { U as Users } from "./users-MXFf7qQ4.js";
import { S as Star } from "./wifi-pHupqmWx.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode);
const TESTIMONIALS = [
  {
    name: "Alexandra Laurent",
    role: "Travel Blogger",
    rating: 5,
    text: "Grand Stay exceeded every expectation. The suite was immaculate, the staff treated us like royalty, and the spa was transcendent. We will never stay anywhere else in the city."
  },
  {
    name: "James & Priya Chen",
    role: "Anniversary Guests",
    rating: 5,
    text: "For our 10th anniversary, Grand Stay created an evening we will cherish forever. The rose petal turndown, private dinner on the terrace, and champagne — pure magic."
  },
  {
    name: "Michael Ashford",
    role: "Business Traveler",
    rating: 5,
    text: "I stay at a different luxury hotel every week. Grand Stay is the only one that feels like home. The breakfast, the concierge team, and the fast WiFi make it a perfect base."
  }
];
const STATS = [
  { value: "25+", label: "Years of Excellence", Icon: Award },
  { value: "120", label: "Luxury Rooms & Suites", Icon: Users },
  { value: "4.9", label: "Guest Satisfaction", Icon: Star },
  { value: "50K+", label: "Happy Guests Served", Icon: Calendar }
];
const featuredRooms = SAMPLE_ROOMS.filter((r) => r.featured).slice(0, 3);
function Home() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "home.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-[90vh] flex items-center justify-center overflow-hidden",
        "data-ocid": "home.hero.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/generated/hotel-hero.dim_1600x900.jpg",
              alt: "Grand Stay Hotel exterior at golden hour",
              className: "absolute inset-0 w-full h-full object-cover"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 gradient-hero-overlay" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center max-w-3xl mx-auto px-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-6 bg-primary/20 text-primary-foreground border-primary/40 font-body text-xs tracking-widest uppercase backdrop-blur-sm", children: "5-Star Luxury Hotel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight text-balance", children: "Where Every Stay Becomes a Memory" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-primary-foreground/85 font-body mb-10 max-w-xl mx-auto leading-relaxed", children: "Experience unparalleled luxury, timeless elegance, and warm hospitality at Grand Stay Hotel — your home away from home." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/booking", "data-ocid": "home.hero.book_now.primary_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  className: "gradient-warm text-primary-foreground shadow-elevated font-body tracking-wide text-base px-8 h-12 hover:opacity-90 transition-smooth",
                  children: [
                    "Book Your Stay",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-1" })
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/rooms",
                  "data-ocid": "home.hero.explore_rooms.secondary_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "lg",
                      variant: "outline",
                      className: "bg-primary-foreground/10 border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/20 font-body tracking-wide text-base px-8 h-12 backdrop-blur-sm transition-smooth",
                      children: "Explore Rooms"
                    }
                  )
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-9 rounded-full border-2 border-primary-foreground/50 flex items-start justify-center pt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1 h-2 bg-primary-foreground/70 rounded-full" }) }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-card border-y border-border shadow-welcome py-6",
        "data-ocid": "home.quick_booking.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body", children: "1 Grand Boulevard, Riviera Heights, CA" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block text-border", children: "|" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body", children: "+1 (800) 472-6387" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block text-border", children: "|" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/booking", "data-ocid": "home.quick_booking.reserve.button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              className: "gradient-warm text-primary-foreground font-body tracking-wide",
              children: "Reserve Now"
            }
          ) })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-muted/30 py-16 border-b border-border",
        "data-ocid": "home.stats.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-8", children: STATS.map(({ value, label, Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl gradient-warm flex items-center justify-center mx-auto mb-3 shadow-welcome", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6 text-primary-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-3xl font-bold text-primary mb-1", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: label })
        ] }, label)) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 bg-background",
        "data-ocid": "home.featured_rooms.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.25em] text-primary font-body mb-2", children: "Our Accommodations" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-4xl font-bold text-foreground mb-4", children: "Exquisitely Curated Rooms" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body max-w-xl mx-auto leading-relaxed", children: "From classic rooms to our legendary penthouse, every space is a sanctuary of refined comfort." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10", children: featuredRooms.map((room, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(RoomCard, { room, index: i + 1 }, room.id)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rooms", "data-ocid": "home.featured_rooms.view_all.button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "lg",
              className: "font-body tracking-wide border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth",
              children: [
                "View All Rooms & Suites",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-1" })
              ]
            }
          ) }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 bg-muted/25 border-y border-border",
        "data-ocid": "home.about.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-16 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.25em] text-primary font-body mb-2", children: "Our Story" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-4xl font-bold text-foreground mb-6", children: "25 Years of Timeless Hospitality" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body mb-4 leading-relaxed", children: "Founded in 1999, Grand Stay Hotel has been welcoming guests from around the world with the same unwavering commitment to excellence. Our halls have seen royalty, celebrated artists, and distinguished dignitaries — all united by a love of genuine luxury." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body mb-8 leading-relaxed", children: "Every detail — from the hand-selected floral arrangements to the carefully curated art collection — tells the story of a hotel that cares deeply about the art of hospitality." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-primary", children: "5★" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body uppercase tracking-wide", children: "Forbes Rating" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px bg-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-primary", children: "AAA" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body uppercase tracking-wide", children: "Diamond Award" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px bg-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-primary", children: "#1" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body uppercase tracking-wide", children: "City's Best Hotel" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: "/assets/generated/hotel-pool.dim_800x600.jpg",
                alt: "Grand Stay Hotel rooftop pool",
                className: "rounded-2xl shadow-elevated w-full h-80 object-cover"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -bottom-5 -left-5 bg-card rounded-xl shadow-elevated px-5 py-4 border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-1", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Star,
                {
                  className: "w-4 h-4 fill-primary text-primary"
                },
                i
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground", children: "Rated #1 in the City" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "50,000+ verified reviews" })
            ] })
          ] })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 bg-background",
        "data-ocid": "home.testimonials.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.25em] text-primary font-body mb-2", children: "Guest Reviews" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-4xl font-bold text-foreground mb-4", children: "Stories From Our Guests" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: TESTIMONIALS.map(({ name, role, rating, text }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "shadow-welcome border-border hover:shadow-luxury transition-smooth",
              "data-ocid": `home.testimonials.item.${i + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mb-4", children: Array.from({ length: rating }).map((_v, starIdx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    className: "w-4 h-4 fill-primary text-primary"
                  },
                  `${name}-star-${starIdx + 1}`
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground leading-relaxed mb-5 font-body italic", children: [
                  '"',
                  text,
                  '"'
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-body text-foreground", children: name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: role })
                ] })
              ] })
            },
            name
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 bg-muted/25 border-t border-border",
        "data-ocid": "home.cta.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-4xl font-bold text-foreground mb-4", children: "Ready for an Unforgettable Experience?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body mb-8 max-w-lg mx-auto leading-relaxed", children: "Reserve your suite today and step into a world of refined elegance. Best rate guaranteed when you book directly." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/booking", "data-ocid": "home.cta.book_now.primary_button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "lg",
                className: "gradient-warm text-primary-foreground font-body tracking-wide text-base px-10 h-12 shadow-welcome hover:shadow-luxury transition-smooth",
                children: "Book Now — Best Rate Guaranteed"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", "data-ocid": "home.cta.contact.secondary_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "lg",
                variant: "outline",
                className: "font-body tracking-wide text-base px-8 h-12 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4 mr-2" }),
                  "Contact Us"
                ]
              }
            ) })
          ] })
        ] })
      }
    )
  ] });
}
export {
  Home as default
};
