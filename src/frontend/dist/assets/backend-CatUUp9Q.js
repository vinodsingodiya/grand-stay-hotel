import { j as jsxRuntimeExports, d as cn } from "./index-D4w6fuFr.js";
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-content",
      className: cn("px-6", className),
      ...props
    }
  );
}
const SAMPLE_ROOMS = [
  {
    id: 1,
    name: "Classic King Room",
    type: "standard",
    description: "A beautifully appointed room featuring a plush king-size bed, city views, and refined contemporary furnishings. Perfect for business or leisure travelers seeking comfort and style.",
    pricePerNight: 320,
    capacity: 2,
    size: 480,
    amenities: ["King Bed", "City View", "Mini Bar", "Rain Shower", "Smart TV"],
    images: ["/assets/generated/room-suite.dim_800x600.jpg"],
    available: true,
    featured: false
  },
  {
    id: 2,
    name: "Deluxe Ocean Suite",
    type: "deluxe",
    description: "Breathtaking ocean panoramas from floor-to-ceiling windows. This suite features a separate living area, premium bath amenities, and access to our exclusive lounge.",
    pricePerNight: 580,
    capacity: 2,
    size: 720,
    amenities: ["Ocean View", "Living Area", "Jacuzzi", "Butler Service", "Espresso Machine"],
    images: ["/assets/generated/room-suite.dim_800x600.jpg"],
    available: true,
    featured: true
  },
  {
    id: 3,
    name: "Grand Presidential Suite",
    type: "suite",
    description: "The pinnacle of luxury at Grand Stay. Two bedrooms, a private dining room, chef service, and panoramic views from your own terrace. Experience unrivaled hospitality.",
    pricePerNight: 1200,
    capacity: 4,
    size: 1400,
    amenities: ["Private Terrace", "Chef Service", "Two Bedrooms", "Baby Grand Piano", "Pool Access"],
    images: ["/assets/generated/room-suite.dim_800x600.jpg"],
    available: true,
    featured: true
  },
  {
    id: 4,
    name: "Garden View Double",
    type: "standard",
    description: "Wake up to tranquil garden views in this elegantly furnished double room. Ideal for couples, featuring a cozy seating area and premium bedding.",
    pricePerNight: 280,
    capacity: 2,
    size: 420,
    amenities: ["Garden View", "Double Bed", "Work Desk", "Bathtub", "Nespresso Machine"],
    images: ["/assets/generated/room-suite.dim_800x600.jpg"],
    available: true,
    featured: false
  },
  {
    id: 5,
    name: "Executive Penthouse",
    type: "penthouse",
    description: "Our crown jewel spans the entire top floor. Private pool, wraparound terrace, art collection, and bespoke concierge available around the clock.",
    pricePerNight: 3500,
    capacity: 6,
    size: 3200,
    amenities: ["Private Pool", "Wraparound Terrace", "Art Collection", "24/7 Concierge", "Helipad Access"],
    images: ["/assets/generated/hotel-pool.dim_800x600.jpg"],
    available: true,
    featured: true
  },
  {
    id: 6,
    name: "Romantic Junior Suite",
    type: "deluxe",
    description: "Crafted for romance — rose petal turndown, champagne on arrival, a deep soaking tub by the window, and premium linen that wraps you in comfort.",
    pricePerNight: 450,
    capacity: 2,
    size: 620,
    amenities: ["Champagne Welcome", "Soaking Tub", "Rose Turndown", "Balcony", "Pillow Menu"],
    images: ["/assets/generated/room-suite.dim_800x600.jpg"],
    available: false,
    featured: false
  },
  {
    id: 7,
    name: "Family Suite",
    type: "suite",
    description: "Spacious and thoughtfully designed for families, featuring two bedrooms, a bunk bed alcove, a kitchenette, and a playful lounge area to keep every generation happy.",
    pricePerNight: 560,
    capacity: 5,
    size: 980,
    amenities: ["Two Bedrooms", "Kitchenette", "Bunk Alcove", "Family Lounge", "Board Games"],
    images: ["/assets/generated/room-suite.dim_800x600.jpg"],
    available: true,
    featured: false
  },
  {
    id: 8,
    name: "Classic Twin Room",
    type: "standard",
    description: "Elegant and practical, this twin room offers two plush single beds, natural light from large windows, and all the essentials for a comfortable and restful stay.",
    pricePerNight: 240,
    capacity: 2,
    size: 390,
    amenities: ["Twin Beds", "City View", "Work Desk", "Smart TV", "Rain Shower"],
    images: ["/assets/generated/room-suite.dim_800x600.jpg"],
    available: true,
    featured: false
  }
];
const SAMPLE_AMENITIES = [
  {
    id: 1,
    name: "Infinity Pool & Spa",
    description: "Our rooftop infinity pool offers stunning skyline views. Relax in the heated waters or indulge in a rejuvenating massage at our award-winning spa.",
    category: "Wellness",
    icon: "pool"
  },
  {
    id: 2,
    name: "Fitness & Wellness Center",
    description: "State-of-the-art equipment, personal trainers on request, yoga studio, and sauna. Open 24 hours for early birds and night owls alike.",
    category: "Fitness",
    icon: "gym"
  },
  {
    id: 3,
    name: "The Grand Restaurant",
    description: "Michelin-starred cuisine from our executive chef. Farm-to-table ingredients, an exceptional wine cellar, and private dining rooms for special occasions.",
    category: "Dining",
    icon: "restaurant"
  },
  {
    id: 4,
    name: "High-Speed WiFi",
    description: "Complimentary 1 Gbps fiber throughout the property — in rooms, lounges, pool areas, and meeting rooms. Never miss a beat.",
    category: "Technology",
    icon: "wifi"
  },
  {
    id: 5,
    name: "Valet Parking & Garage",
    description: "Complimentary valet parking for all guests. Secure underground garage with EV charging stations. Your vehicle is in expert hands.",
    category: "Transport",
    icon: "parking"
  },
  {
    id: 6,
    name: "Signature Spa & Beauty",
    description: "Eight treatment rooms offering over 60 services. Aromatherapy, hot stone massage, facials, and exclusive Grand Stay signature rituals.",
    category: "Wellness",
    icon: "spa"
  },
  {
    id: 7,
    name: "The Bronze Bar & Lounge",
    description: "Artisan cocktails, rare whiskeys, and a curated champagne list. Live jazz Thursday through Saturday from 8 PM in our intimate lounge setting.",
    category: "Dining",
    icon: "bar"
  },
  {
    id: 8,
    name: "Concierge & Butler",
    description: "Our dedicated concierge team arranges private tours, exclusive restaurant reservations, helicopter transfers, and anything your heart desires.",
    category: "Services",
    icon: "concierge"
  }
];
function getRoom(id) {
  return SAMPLE_ROOMS.find((r) => r.id === id);
}
function createBookingMock(req) {
  const nights = (new Date(req.checkOut).getTime() - new Date(req.checkIn).getTime()) / (1e3 * 60 * 60 * 24);
  const room = getRoom(req.roomId);
  return {
    id: `BK-${Date.now()}`,
    roomId: req.roomId,
    guestName: req.guestName,
    guestEmail: req.guestEmail,
    checkIn: req.checkIn,
    checkOut: req.checkOut,
    guests: req.guests,
    totalAmount: ((room == null ? void 0 : room.pricePerNight) ?? 0) * Math.max(nights, 1),
    status: "confirmed",
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
function submitInquiryMock(req) {
  return {
    id: Date.now(),
    ...req,
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
export {
  Card as C,
  SAMPLE_ROOMS as S,
  CardContent as a,
  SAMPLE_AMENITIES as b,
  createBookingMock as c,
  submitInquiryMock as s
};
