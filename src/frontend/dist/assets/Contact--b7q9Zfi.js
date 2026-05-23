import { c as createLucideIcon, j as jsxRuntimeExports, d as cn, r as reactExports, M as MapPin, P as Phone, a as Mail, B as Button, S as Separator, u as ue } from "./index-D4w6fuFr.js";
import { C as Card, a as CardContent, s as submitInquiryMock } from "./backend-CatUUp9Q.js";
import { C as CircleCheck, L as Label, I as Input } from "./label-CLiJ2Uui.js";
import { C as Clock } from "./clock-BO_Cc82M.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const SUBJECTS = [
  "Room Reservation",
  "Special Occasions",
  "Corporate & Events",
  "Spa & Wellness",
  "Accessibility Needs",
  "General Inquiry",
  "Other"
];
const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Address",
    value: "1 Grand Boulevard, Riviera Heights, CA 90210"
  },
  {
    icon: Phone,
    label: "Reservations",
    value: "+1 (800) 472-6387"
  },
  {
    icon: Mail,
    label: "Email",
    value: "reservations@grandstay.com"
  },
  {
    icon: Clock,
    label: "Front Desk",
    value: "Open 24 hours, 7 days a week"
  }
];
const FAQS = [
  {
    q: "What are the check-in and check-out times?",
    a: "Standard check-in is from 3:00 PM and check-out is by 12:00 PM. Early check-in and late check-out are available subject to availability."
  },
  {
    q: "Is parking complimentary?",
    a: "Yes, complimentary valet parking is included for all registered guests. EV charging stations are available in our underground garage."
  },
  {
    q: "Are pets allowed?",
    a: "Grand Stay is pet-friendly. Dogs up to 30 lbs are welcome. Please inform us at the time of booking. A pet fee may apply."
  },
  {
    q: "What is your cancellation policy?",
    a: "Reservations may be cancelled free of charge up to 48 hours before the scheduled arrival date. Late cancellations incur one night's room rate."
  }
];
function Contact() {
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    phone: "",
    subject: SUBJECTS[0],
    message: ""
  });
  const [submitted, setSubmitted] = reactExports.useState(false);
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [errors, setErrors] = reactExports.useState({});
  const [openFaq, setOpenFaq] = reactExports.useState(null);
  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!form.email.includes("@")) e.email = "A valid email is required.";
    if (!form.message.trim()) e.message = "Please enter a message.";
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
    await new Promise((r) => setTimeout(r, 1e3));
    submitInquiryMock(form);
    setSubmitted(true);
    ue.success("Message sent!", {
      description: "Our team will respond within 24 hours."
    });
    setIsLoading(false);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "contact.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.25em] text-primary font-body mb-2", children: "Get in Touch" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl sm:text-5xl font-bold text-foreground mb-4", children: "Contact Us" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body max-w-md mx-auto leading-relaxed", children: "Our concierge team is here to assist you — whether you're planning your stay, a special event, or simply have a question." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-5xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-5 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-welcome", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground mb-5", children: "Hotel Information" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-4", children: CONTACT_INFO.map(({ icon: Icon, label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg gradient-warm flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body font-semibold uppercase tracking-wider text-muted-foreground", children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-foreground", children: value })
            ] })
          ] }, label)) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-welcome overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/40 h-44 flex items-center justify-center border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-8 h-8 text-primary mx-auto mb-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: "Riviera Heights, CA" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "1 Grand Boulevard" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: "https://maps.google.com/?q=Riviera+Heights+CA",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "text-sm text-primary hover:underline font-body flex items-center gap-1",
              "data-ocid": "contact.directions.link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5" }),
                "Get Directions"
              ]
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-3", children: submitted ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "border-border shadow-elevated h-full",
          "data-ocid": "contact.success_state",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-10 flex flex-col items-center justify-center text-center h-full gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-8 h-8 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-foreground", children: "Message Received!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body leading-relaxed max-w-sm", children: "Thank you for reaching out. A member of our concierge team will respond to your inquiry within 24 hours." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => {
                  setSubmitted(false);
                  setForm({
                    name: "",
                    email: "",
                    phone: "",
                    subject: SUBJECTS[0],
                    message: ""
                  });
                },
                className: "font-body border-border mt-2",
                "data-ocid": "contact.send_another.button",
                children: "Send Another Message"
              }
            )
          ] })
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-welcome", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground mb-5", children: "Send Us a Message" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: handleSubmit,
            noValidate: true,
            className: "space-y-5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "name",
                      className: "font-body text-sm mb-1.5 block",
                      children: "Full Name *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "name",
                      placeholder: "Alexandra Laurent",
                      value: form.name,
                      onChange: (e) => handleChange("name", e.target.value),
                      className: "font-body",
                      "data-ocid": "contact.name.input"
                    }
                  ),
                  errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-destructive text-xs mt-1 font-body",
                      "data-ocid": "contact.name.field_error",
                      children: errors.name
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "email",
                      className: "font-body text-sm mb-1.5 block",
                      children: "Email Address *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "email",
                      type: "email",
                      placeholder: "alexandra@example.com",
                      value: form.email,
                      onChange: (e) => handleChange("email", e.target.value),
                      className: "font-body",
                      "data-ocid": "contact.email.input"
                    }
                  ),
                  errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-destructive text-xs mt-1 font-body",
                      "data-ocid": "contact.email.field_error",
                      children: errors.email
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "phone",
                      className: "font-body text-sm mb-1.5 block",
                      children: "Phone (Optional)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "phone",
                      type: "tel",
                      placeholder: "+1 (555) 000-0000",
                      value: form.phone ?? "",
                      onChange: (e) => handleChange("phone", e.target.value),
                      className: "font-body",
                      "data-ocid": "contact.phone.input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "subject",
                      className: "font-body text-sm mb-1.5 block",
                      children: "Subject"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "select",
                    {
                      id: "subject",
                      value: form.subject,
                      onChange: (e) => handleChange("subject", e.target.value),
                      className: "w-full font-body bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring",
                      "data-ocid": "contact.subject.select",
                      children: SUBJECTS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "message",
                    className: "font-body text-sm mb-1.5 block",
                    children: "Message *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "message",
                    placeholder: "How can our team help you? Please share any details about your upcoming stay, special requests, or questions…",
                    value: form.message,
                    onChange: (e) => handleChange("message", e.target.value),
                    rows: 5,
                    className: "font-body resize-none",
                    "data-ocid": "contact.message.textarea"
                  }
                ),
                errors.message && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-destructive text-xs mt-1 font-body",
                    "data-ocid": "contact.message.field_error",
                    children: errors.message
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  disabled: isLoading,
                  className: "w-full gradient-warm text-primary-foreground font-body tracking-wide h-11 shadow-welcome hover:shadow-luxury transition-smooth",
                  "data-ocid": "contact.submit.primary_button",
                  children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" }),
                    "Sending…"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" }),
                    "Send Message"
                  ] })
                }
              )
            ]
          }
        )
      ] }) }) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 bg-muted/25 border-t border-border",
        "data-ocid": "contact.faq.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-3xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.25em] text-primary font-body mb-2", children: "Help Center" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl sm:text-3xl font-bold text-foreground", children: "Frequently Asked Questions" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "contact.faq.list", children: FAQS.map(({ q, a }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "border-border shadow-welcome",
              "data-ocid": `contact.faq.item.${FAQS.findIndex((f) => f.q === q) + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "w-full text-left px-5 py-4 flex items-center justify-between gap-3 hover:bg-muted/20 transition-colors duration-200 rounded-xl",
                    onClick: () => {
                      const idx = FAQS.findIndex((f) => f.q === q);
                      setOpenFaq(openFaq === idx ? null : idx);
                    },
                    "aria-expanded": openFaq === FAQS.findIndex((f) => f.q === q),
                    "data-ocid": `contact.faq.${FAQS.findIndex((f) => f.q === q) + 1}.toggle`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-body text-foreground pr-4", children: q }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `text-primary text-lg font-light transition-transform duration-200 shrink-0 ${openFaq === FAQS.findIndex((f) => f.q === q) ? "rotate-45" : ""}`,
                          children: "+"
                        }
                      )
                    ]
                  }
                ),
                openFaq === FAQS.findIndex((f) => f.q === q) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-3" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body leading-relaxed", children: a })
                ] })
              ] })
            },
            q
          )) })
        ] })
      }
    )
  ] });
}
export {
  Contact as default
};
