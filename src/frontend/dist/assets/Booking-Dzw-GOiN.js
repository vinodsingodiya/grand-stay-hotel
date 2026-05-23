import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, S as Separator, u as ue } from "./index-D4w6fuFr.js";
import { B as Badge } from "./badge-C4w5iFvT.js";
import { S as SAMPLE_ROOMS, C as Card, a as CardContent, c as createBookingMock } from "./backend-CatUUp9Q.js";
import { C as CircleCheck, L as Label, I as Input } from "./label-CLiJ2Uui.js";
import { U as Users } from "./users-MXFf7qQ4.js";
import { C as ChevronRight } from "./chevron-right-CY2rywoX.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode);
function getNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime();
  return Math.max(0, Math.floor(diff / (1e3 * 60 * 60 * 24)));
}
const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
const tomorrow = new Date(Date.now() + 864e5).toISOString().split("T")[0];
function Booking() {
  const [form, setForm] = reactExports.useState({
    roomId: SAMPLE_ROOMS[0].id,
    guestName: "",
    guestEmail: "",
    checkIn: today,
    checkOut: tomorrow,
    guests: 1
  });
  const [submitted, setSubmitted] = reactExports.useState(null);
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [errors, setErrors] = reactExports.useState({});
  const selectedRoom = SAMPLE_ROOMS.find((r) => r.id === form.roomId) ?? SAMPLE_ROOMS[0];
  const nights = getNights(form.checkIn, form.checkOut);
  const subtotal = selectedRoom.pricePerNight * nights;
  const taxes = Math.round(subtotal * 0.12);
  const total = subtotal + taxes;
  function validate() {
    const e = {};
    if (!form.guestName.trim()) e.guestName = "Full name is required.";
    if (!form.guestEmail.includes("@"))
      e.guestEmail = "A valid email is required.";
    if (!form.checkIn) e.checkIn = "Check-in date is required.";
    if (!form.checkOut) e.checkOut = "Check-out date is required.";
    if (nights < 1) e.checkOut = "Check-out must be after check-in.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: void 0 }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    const booking = createBookingMock(form);
    setSubmitted(booking);
    ue.success("Booking confirmed!", {
      description: `Confirmation ID: ${booking.id}`
    });
    setIsLoading(false);
  }
  if (submitted) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "py-20 bg-background min-h-[70vh] flex items-center",
        "data-ocid": "booking.success_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-xl text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground mb-3", children: "Booking Confirmed!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground font-body mb-6 leading-relaxed", children: [
            "Thank you, ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: submitted.guestName }),
            "! Your reservation at Grand Stay Hotel has been confirmed. A confirmation email has been sent to ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: submitted.guestEmail }),
            "."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "text-left shadow-welcome border-border mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-6 space-y-3", children: [
            ["Confirmation ID", submitted.id],
            ["Room", selectedRoom.name],
            ["Check-in", submitted.checkIn],
            ["Check-out", submitted.checkOut],
            ["Guests", `${submitted.guests}`],
            ["Total Charged", `$${submitted.totalAmount.toLocaleString()}`]
          ].map(([label, val]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between text-sm",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-body", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold font-body text-foreground", children: val })
              ]
            },
            label
          )) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", "data-ocid": "booking.back_home.button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "gradient-warm text-primary-foreground font-body w-full sm:w-auto", children: "Back to Home" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setSubmitted(null),
                className: "font-body border-border",
                "data-ocid": "booking.new_booking.button",
                children: "Make Another Booking"
              }
            )
          ] })
        ] })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "booking.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.25em] text-primary font-body mb-2", children: "Reservations" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl sm:text-5xl font-bold text-foreground mb-4", children: "Book Your Stay" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body max-w-md mx-auto", children: "Reserve your room directly for the best available rate — guaranteed." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-5xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("form", { onSubmit: handleSubmit, noValidate: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-welcome", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-lg font-semibold text-foreground mb-5 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-5 h-5 text-primary" }),
            "Select Your Room"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: SAMPLE_ROOMS.filter((r) => r.available).map((room) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => handleChange("roomId", room.id),
              className: `text-left p-4 rounded-xl border-2 transition-smooth ${form.roomId === room.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`,
              "data-ocid": `booking.room_select.${room.id}.button`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-start mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-body text-foreground", children: room.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: form.roomId === room.id ? "default" : "secondary",
                      className: `text-xs ${form.roomId === room.id ? "gradient-warm text-primary-foreground border-0" : ""}`,
                      children: room.type
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body", children: [
                  "$",
                  room.pricePerNight,
                  "/night"
                ] })
              ]
            },
            room.id
          )) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-welcome", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-lg font-semibold text-foreground mb-5 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-5 h-5 text-primary" }),
            "Dates & Guests"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "checkIn",
                  className: "font-body text-sm mb-1.5 block",
                  children: "Check-In"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "checkIn",
                  type: "date",
                  value: form.checkIn,
                  min: today,
                  onChange: (e) => handleChange("checkIn", e.target.value),
                  className: "font-body",
                  "data-ocid": "booking.check_in.input"
                }
              ),
              errors.checkIn && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-destructive text-xs mt-1 font-body",
                  "data-ocid": "booking.check_in.field_error",
                  children: errors.checkIn
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "checkOut",
                  className: "font-body text-sm mb-1.5 block",
                  children: "Check-Out"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "checkOut",
                  type: "date",
                  value: form.checkOut,
                  min: form.checkIn || today,
                  onChange: (e) => handleChange("checkOut", e.target.value),
                  className: "font-body",
                  "data-ocid": "booking.check_out.input"
                }
              ),
              errors.checkOut && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-destructive text-xs mt-1 font-body",
                  "data-ocid": "booking.check_out.field_error",
                  children: errors.checkOut
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Label,
                {
                  htmlFor: "guests",
                  className: "font-body text-sm mb-1.5 flex items-center gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4" }),
                    "Number of Guests"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: "guests",
                  value: form.guests,
                  onChange: (e) => handleChange(
                    "guests",
                    Number.parseInt(e.target.value)
                  ),
                  className: "w-full font-body bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring",
                  "data-ocid": "booking.guests.select",
                  children: Array.from(
                    { length: selectedRoom.capacity },
                    (_, i) => i + 1
                  ).map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: n, children: [
                    n,
                    " ",
                    n === 1 ? "Guest" : "Guests"
                  ] }, n))
                }
              )
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-welcome", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-lg font-semibold text-foreground mb-5 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5 text-primary" }),
            "Guest Information"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "guestName",
                  className: "font-body text-sm mb-1.5 block",
                  children: "Full Name"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "guestName",
                  placeholder: "Alexandra Laurent",
                  value: form.guestName,
                  onChange: (e) => handleChange("guestName", e.target.value),
                  className: "font-body",
                  "data-ocid": "booking.guest_name.input"
                }
              ),
              errors.guestName && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-destructive text-xs mt-1 font-body",
                  "data-ocid": "booking.guest_name.field_error",
                  children: errors.guestName
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "guestEmail",
                  className: "font-body text-sm mb-1.5 block",
                  children: "Email Address"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "guestEmail",
                  type: "email",
                  placeholder: "alexandra@example.com",
                  value: form.guestEmail,
                  onChange: (e) => handleChange("guestEmail", e.target.value),
                  className: "font-body",
                  "data-ocid": "booking.guest_email.input"
                }
              ),
              errors.guestEmail && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-destructive text-xs mt-1 font-body",
                  "data-ocid": "booking.guest_email.field_error",
                  children: errors.guestEmail
                }
              )
            ] })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-32", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground mb-5", children: "Booking Summary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: selectedRoom.images[0] ?? "/assets/generated/room-suite.dim_800x600.jpg",
            alt: selectedRoom.name,
            className: "w-full h-36 object-cover rounded-xl mb-4"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: selectedRoom.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body capitalize mb-4", children: [
          selectedRoom.type,
          " · ",
          selectedRoom.size,
          " sq ft"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 rounded-lg p-3 mb-4 text-sm font-body", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mb-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Check-in" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: form.checkIn || "—" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Check-out" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: form.checkOut || "—" })
          ] })
        ] }),
        nights > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5 text-sm font-body", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                "$",
                selectedRoom.pricePerNight.toLocaleString(),
                " ×",
                " ",
                nights,
                " night",
                nights !== 1 ? "s" : ""
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                "$",
                subtotal.toLocaleString()
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Taxes & fees (12%)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                "$",
                taxes.toLocaleString()
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-display", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-display text-lg", children: [
                "$",
                total.toLocaleString()
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: isLoading || nights < 1,
            className: "w-full gradient-warm text-primary-foreground font-body tracking-wide mt-5 h-11 transition-smooth shadow-welcome hover:shadow-luxury",
            "data-ocid": "booking.submit.primary_button",
            children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" }),
              "Confirming…"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              "Confirm Reservation",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body text-center mt-3 flex items-center justify-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-3 h-3" }),
          "Free cancellation up to 48 hours before check-in"
        ] })
      ] }) }) }) })
    ] }) }) }) })
  ] });
}
export {
  Booking as default
};
