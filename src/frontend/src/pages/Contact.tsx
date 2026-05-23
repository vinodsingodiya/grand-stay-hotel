import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { submitInquiryMock } from "@/lib/backend";
import type { CreateInquiryRequest } from "@/types";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const SUBJECTS = [
  "Room Reservation",
  "Special Occasions",
  "Corporate & Events",
  "Spa & Wellness",
  "Accessibility Needs",
  "General Inquiry",
  "Other",
];

const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Address",
    value: "1 Grand Boulevard, Riviera Heights, CA 90210",
  },
  {
    icon: Phone,
    label: "Reservations",
    value: "+1 (800) 472-6387",
  },
  {
    icon: Mail,
    label: "Email",
    value: "reservations@grandstay.com",
  },
  {
    icon: Clock,
    label: "Front Desk",
    value: "Open 24 hours, 7 days a week",
  },
];

const FAQS = [
  {
    q: "What are the check-in and check-out times?",
    a: "Standard check-in is from 3:00 PM and check-out is by 12:00 PM. Early check-in and late check-out are available subject to availability.",
  },
  {
    q: "Is parking complimentary?",
    a: "Yes, complimentary valet parking is included for all registered guests. EV charging stations are available in our underground garage.",
  },
  {
    q: "Are pets allowed?",
    a: "Grand Stay is pet-friendly. Dogs up to 30 lbs are welcome. Please inform us at the time of booking. A pet fee may apply.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Reservations may be cancelled free of charge up to 48 hours before the scheduled arrival date. Late cancellations incur one night's room rate.",
  },
];

export default function Contact() {
  const [form, setForm] = useState<CreateInquiryRequest>({
    name: "",
    email: "",
    phone: "",
    subject: SUBJECTS[0],
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<keyof CreateInquiryRequest, string>>
  >({});
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  function validate(): boolean {
    const e: Partial<Record<keyof CreateInquiryRequest, string>> = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!form.email.includes("@")) e.email = "A valid email is required.";
    if (!form.message.trim()) e.message = "Please enter a message.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleChange(field: keyof CreateInquiryRequest, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    submitInquiryMock(form);
    setSubmitted(true);
    toast.success("Message sent!", {
      description: "Our team will respond within 24 hours.",
    });
    setIsLoading(false);
  }

  return (
    <div data-ocid="contact.page">
      {/* Header */}
      <section className="bg-card border-b border-border py-14">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-primary font-body mb-2">
            Get in Touch
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Contact Us
          </h1>
          <p className="text-muted-foreground font-body max-w-md mx-auto leading-relaxed">
            Our concierge team is here to assist you — whether you're planning
            your stay, a special event, or simply have a question.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Contact Info + Map placeholder */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-border shadow-welcome">
                <CardContent className="p-6">
                  <h2 className="font-display text-lg font-semibold text-foreground mb-5">
                    Hotel Information
                  </h2>
                  <ul className="space-y-4">
                    {CONTACT_INFO.map(({ icon: Icon, label, value }) => (
                      <li key={label} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg gradient-warm flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-4 h-4 text-primary-foreground" />
                        </div>
                        <div>
                          <p className="text-xs font-body font-semibold uppercase tracking-wider text-muted-foreground">
                            {label}
                          </p>
                          <p className="text-sm font-body text-foreground">
                            {value}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Map placeholder */}
              <Card className="border-border shadow-welcome overflow-hidden">
                <div className="bg-muted/40 h-44 flex items-center justify-center border-b border-border">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground font-body">
                      Riviera Heights, CA
                    </p>
                    <p className="text-xs text-muted-foreground font-body">
                      1 Grand Boulevard
                    </p>
                  </div>
                </div>
                <CardContent className="p-4">
                  <a
                    href="https://maps.google.com/?q=Riviera+Heights+CA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline font-body flex items-center gap-1"
                    data-ocid="contact.directions.link"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    Get Directions
                  </a>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <Card
                  className="border-border shadow-elevated h-full"
                  data-ocid="contact.success_state"
                >
                  <CardContent className="p-10 flex flex-col items-center justify-center text-center h-full gap-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      Message Received!
                    </h3>
                    <p className="text-muted-foreground font-body leading-relaxed max-w-sm">
                      Thank you for reaching out. A member of our concierge team
                      will respond to your inquiry within 24 hours.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: "",
                          email: "",
                          phone: "",
                          subject: SUBJECTS[0],
                          message: "",
                        });
                      }}
                      className="font-body border-border mt-2"
                      data-ocid="contact.send_another.button"
                    >
                      Send Another Message
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-border shadow-welcome">
                  <CardContent className="p-6">
                    <h2 className="font-display text-lg font-semibold text-foreground mb-5">
                      Send Us a Message
                    </h2>
                    <form
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <Label
                            htmlFor="name"
                            className="font-body text-sm mb-1.5 block"
                          >
                            Full Name *
                          </Label>
                          <Input
                            id="name"
                            placeholder="Alexandra Laurent"
                            value={form.name}
                            onChange={(e) =>
                              handleChange("name", e.target.value)
                            }
                            className="font-body"
                            data-ocid="contact.name.input"
                          />
                          {errors.name && (
                            <p
                              className="text-destructive text-xs mt-1 font-body"
                              data-ocid="contact.name.field_error"
                            >
                              {errors.name}
                            </p>
                          )}
                        </div>
                        <div>
                          <Label
                            htmlFor="email"
                            className="font-body text-sm mb-1.5 block"
                          >
                            Email Address *
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="alexandra@example.com"
                            value={form.email}
                            onChange={(e) =>
                              handleChange("email", e.target.value)
                            }
                            className="font-body"
                            data-ocid="contact.email.input"
                          />
                          {errors.email && (
                            <p
                              className="text-destructive text-xs mt-1 font-body"
                              data-ocid="contact.email.field_error"
                            >
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <Label
                            htmlFor="phone"
                            className="font-body text-sm mb-1.5 block"
                          >
                            Phone (Optional)
                          </Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="+1 (555) 000-0000"
                            value={form.phone ?? ""}
                            onChange={(e) =>
                              handleChange("phone", e.target.value)
                            }
                            className="font-body"
                            data-ocid="contact.phone.input"
                          />
                        </div>
                        <div>
                          <Label
                            htmlFor="subject"
                            className="font-body text-sm mb-1.5 block"
                          >
                            Subject
                          </Label>
                          <select
                            id="subject"
                            value={form.subject}
                            onChange={(e) =>
                              handleChange("subject", e.target.value)
                            }
                            className="w-full font-body bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                            data-ocid="contact.subject.select"
                          >
                            {SUBJECTS.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <Label
                          htmlFor="message"
                          className="font-body text-sm mb-1.5 block"
                        >
                          Message *
                        </Label>
                        <Textarea
                          id="message"
                          placeholder="How can our team help you? Please share any details about your upcoming stay, special requests, or questions…"
                          value={form.message}
                          onChange={(e) =>
                            handleChange("message", e.target.value)
                          }
                          rows={5}
                          className="font-body resize-none"
                          data-ocid="contact.message.textarea"
                        />
                        {errors.message && (
                          <p
                            className="text-destructive text-xs mt-1 font-body"
                            data-ocid="contact.message.field_error"
                          >
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full gradient-warm text-primary-foreground font-body tracking-wide h-11 shadow-welcome hover:shadow-luxury transition-smooth"
                        data-ocid="contact.submit.primary_button"
                      >
                        {isLoading ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                            Sending…
                          </span>
                        ) : (
                          <span className="flex items-center gap-1.5">
                            <Send className="w-4 h-4" />
                            Send Message
                          </span>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        className="py-16 bg-muted/25 border-t border-border"
        data-ocid="contact.faq.section"
      >
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-primary font-body mb-2">
              Help Center
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3" data-ocid="contact.faq.list">
            {FAQS.map(({ q, a }) => (
              <Card
                key={q}
                className="border-border shadow-welcome"
                data-ocid={`contact.faq.item.${FAQS.findIndex((f) => f.q === q) + 1}`}
              >
                <CardContent className="p-0">
                  <button
                    type="button"
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-3 hover:bg-muted/20 transition-colors duration-200 rounded-xl"
                    onClick={() => {
                      const idx = FAQS.findIndex((f) => f.q === q);
                      setOpenFaq(openFaq === idx ? null : idx);
                    }}
                    aria-expanded={openFaq === FAQS.findIndex((f) => f.q === q)}
                    data-ocid={`contact.faq.${FAQS.findIndex((f) => f.q === q) + 1}.toggle`}
                  >
                    <p className="text-sm font-semibold font-body text-foreground pr-4">
                      {q}
                    </p>
                    <span
                      className={`text-primary text-lg font-light transition-transform duration-200 shrink-0 ${openFaq === FAQS.findIndex((f) => f.q === q) ? "rotate-45" : ""}`}
                    >
                      +
                    </span>
                  </button>
                  {openFaq === FAQS.findIndex((f) => f.q === q) && (
                    <div className="px-5 pb-4">
                      <Separator className="mb-3" />
                      <p className="text-sm text-muted-foreground font-body leading-relaxed">
                        {a}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
