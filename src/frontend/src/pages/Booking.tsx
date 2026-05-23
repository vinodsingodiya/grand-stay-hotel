import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { SAMPLE_ROOMS, createBookingMock } from "@/lib/backend";
import type { CreateBookingRequest, Booking as HotelBooking } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Info,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function getNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

const today = new Date().toISOString().split("T")[0];
const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

export default function Booking() {
  const [form, setForm] = useState<CreateBookingRequest>({
    roomId: SAMPLE_ROOMS[0].id,
    guestName: "",
    guestEmail: "",
    checkIn: today,
    checkOut: tomorrow,
    guests: 1,
  });
  const [submitted, setSubmitted] = useState<HotelBooking | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<keyof CreateBookingRequest, string>>
  >({});

  const selectedRoom =
    SAMPLE_ROOMS.find((r) => r.id === form.roomId) ?? SAMPLE_ROOMS[0];
  const nights = getNights(form.checkIn, form.checkOut);
  const subtotal = selectedRoom.pricePerNight * nights;
  const taxes = Math.round(subtotal * 0.12);
  const total = subtotal + taxes;

  function validate(): boolean {
    const e: Partial<Record<keyof CreateBookingRequest, string>> = {};
    if (!form.guestName.trim()) e.guestName = "Full name is required.";
    if (!form.guestEmail.includes("@"))
      e.guestEmail = "A valid email is required.";
    if (!form.checkIn) e.checkIn = "Check-in date is required.";
    if (!form.checkOut) e.checkOut = "Check-out date is required.";
    if (nights < 1) e.checkOut = "Check-out must be after check-in.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleChange(
    field: keyof CreateBookingRequest,
    value: string | number,
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    const booking = createBookingMock(form);
    setSubmitted(booking);
    toast.success("Booking confirmed!", {
      description: `Confirmation ID: ${booking.id}`,
    });
    setIsLoading(false);
  }

  if (submitted) {
    return (
      <div
        className="py-20 bg-background min-h-[70vh] flex items-center"
        data-ocid="booking.success_state"
      >
        <div className="container mx-auto px-4 max-w-xl text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-3">
            Booking Confirmed!
          </h1>
          <p className="text-muted-foreground font-body mb-6 leading-relaxed">
            Thank you, <strong>{submitted.guestName}</strong>! Your reservation
            at Grand Stay Hotel has been confirmed. A confirmation email has
            been sent to <strong>{submitted.guestEmail}</strong>.
          </p>
          <Card className="text-left shadow-welcome border-border mb-8">
            <CardContent className="p-6 space-y-3">
              {[
                ["Confirmation ID", submitted.id],
                ["Room", selectedRoom.name],
                ["Check-in", submitted.checkIn],
                ["Check-out", submitted.checkOut],
                ["Guests", `${submitted.guests}`],
                ["Total Charged", `$${submitted.totalAmount.toLocaleString()}`],
              ].map(([label, val]) => (
                <div
                  key={label}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-muted-foreground font-body">
                    {label}
                  </span>
                  <span className="font-semibold font-body text-foreground">
                    {val}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/" data-ocid="booking.back_home.button">
              <Button className="gradient-warm text-primary-foreground font-body w-full sm:w-auto">
                Back to Home
              </Button>
            </Link>
            <Button
              variant="outline"
              onClick={() => setSubmitted(null)}
              className="font-body border-border"
              data-ocid="booking.new_booking.button"
            >
              Make Another Booking
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div data-ocid="booking.page">
      {/* Header */}
      <section className="bg-card border-b border-border py-14">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-primary font-body mb-2">
            Reservations
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Book Your Stay
          </h1>
          <p className="text-muted-foreground font-body max-w-md mx-auto">
            Reserve your room directly for the best available rate — guaranteed.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left: Form */}
              <div className="lg:col-span-2 space-y-8">
                {/* Room Selection */}
                <Card className="border-border shadow-welcome">
                  <CardContent className="p-6">
                    <h2 className="font-display text-lg font-semibold text-foreground mb-5 flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-primary" />
                      Select Your Room
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {SAMPLE_ROOMS.filter((r) => r.available).map((room) => (
                        <button
                          type="button"
                          key={room.id}
                          onClick={() => handleChange("roomId", room.id)}
                          className={`text-left p-4 rounded-xl border-2 transition-smooth ${
                            form.roomId === room.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                          data-ocid={`booking.room_select.${room.id}.button`}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <p className="text-sm font-semibold font-body text-foreground">
                              {room.name}
                            </p>
                            <Badge
                              variant={
                                form.roomId === room.id
                                  ? "default"
                                  : "secondary"
                              }
                              className={`text-xs ${form.roomId === room.id ? "gradient-warm text-primary-foreground border-0" : ""}`}
                            >
                              {room.type}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground font-body">
                            ${room.pricePerNight}/night
                          </p>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Dates & Guests */}
                <Card className="border-border shadow-welcome">
                  <CardContent className="p-6">
                    <h2 className="font-display text-lg font-semibold text-foreground mb-5 flex items-center gap-2">
                      <CalendarDays className="w-5 h-5 text-primary" />
                      Dates & Guests
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <Label
                          htmlFor="checkIn"
                          className="font-body text-sm mb-1.5 block"
                        >
                          Check-In
                        </Label>
                        <Input
                          id="checkIn"
                          type="date"
                          value={form.checkIn}
                          min={today}
                          onChange={(e) =>
                            handleChange("checkIn", e.target.value)
                          }
                          className="font-body"
                          data-ocid="booking.check_in.input"
                        />
                        {errors.checkIn && (
                          <p
                            className="text-destructive text-xs mt-1 font-body"
                            data-ocid="booking.check_in.field_error"
                          >
                            {errors.checkIn}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label
                          htmlFor="checkOut"
                          className="font-body text-sm mb-1.5 block"
                        >
                          Check-Out
                        </Label>
                        <Input
                          id="checkOut"
                          type="date"
                          value={form.checkOut}
                          min={form.checkIn || today}
                          onChange={(e) =>
                            handleChange("checkOut", e.target.value)
                          }
                          className="font-body"
                          data-ocid="booking.check_out.input"
                        />
                        {errors.checkOut && (
                          <p
                            className="text-destructive text-xs mt-1 font-body"
                            data-ocid="booking.check_out.field_error"
                          >
                            {errors.checkOut}
                          </p>
                        )}
                      </div>
                      <div className="sm:col-span-2">
                        <Label
                          htmlFor="guests"
                          className="font-body text-sm mb-1.5 flex items-center gap-1.5"
                        >
                          <Users className="w-4 h-4" />
                          Number of Guests
                        </Label>
                        <select
                          id="guests"
                          value={form.guests}
                          onChange={(e) =>
                            handleChange(
                              "guests",
                              Number.parseInt(e.target.value),
                            )
                          }
                          className="w-full font-body bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                          data-ocid="booking.guests.select"
                        >
                          {Array.from(
                            { length: selectedRoom.capacity },
                            (_, i) => i + 1,
                          ).map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Guest Info */}
                <Card className="border-border shadow-welcome">
                  <CardContent className="p-6">
                    <h2 className="font-display text-lg font-semibold text-foreground mb-5 flex items-center gap-2">
                      <Users className="w-5 h-5 text-primary" />
                      Guest Information
                    </h2>
                    <div className="space-y-5">
                      <div>
                        <Label
                          htmlFor="guestName"
                          className="font-body text-sm mb-1.5 block"
                        >
                          Full Name
                        </Label>
                        <Input
                          id="guestName"
                          placeholder="Alexandra Laurent"
                          value={form.guestName}
                          onChange={(e) =>
                            handleChange("guestName", e.target.value)
                          }
                          className="font-body"
                          data-ocid="booking.guest_name.input"
                        />
                        {errors.guestName && (
                          <p
                            className="text-destructive text-xs mt-1 font-body"
                            data-ocid="booking.guest_name.field_error"
                          >
                            {errors.guestName}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label
                          htmlFor="guestEmail"
                          className="font-body text-sm mb-1.5 block"
                        >
                          Email Address
                        </Label>
                        <Input
                          id="guestEmail"
                          type="email"
                          placeholder="alexandra@example.com"
                          value={form.guestEmail}
                          onChange={(e) =>
                            handleChange("guestEmail", e.target.value)
                          }
                          className="font-body"
                          data-ocid="booking.guest_email.input"
                        />
                        {errors.guestEmail && (
                          <p
                            className="text-destructive text-xs mt-1 font-body"
                            data-ocid="booking.guest_email.field_error"
                          >
                            {errors.guestEmail}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right: Summary */}
              <div className="lg:col-span-1">
                <div className="sticky top-32">
                  <Card className="border-border shadow-elevated">
                    <CardContent className="p-6">
                      <h3 className="font-display text-lg font-semibold text-foreground mb-5">
                        Booking Summary
                      </h3>
                      <img
                        src={
                          selectedRoom.images[0] ??
                          "/assets/generated/room-suite.dim_800x600.jpg"
                        }
                        alt={selectedRoom.name}
                        className="w-full h-36 object-cover rounded-xl mb-4"
                      />
                      <p className="font-display font-semibold text-foreground">
                        {selectedRoom.name}
                      </p>
                      <p className="text-xs text-muted-foreground font-body capitalize mb-4">
                        {selectedRoom.type} · {selectedRoom.size} sq ft
                      </p>

                      <div className="bg-muted/30 rounded-lg p-3 mb-4 text-sm font-body">
                        <div className="flex justify-between mb-1.5">
                          <span className="text-muted-foreground">
                            Check-in
                          </span>
                          <span className="text-foreground">
                            {form.checkIn || "—"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Check-out
                          </span>
                          <span className="text-foreground">
                            {form.checkOut || "—"}
                          </span>
                        </div>
                      </div>

                      {nights > 0 && (
                        <>
                          <Separator className="my-4" />
                          <div className="space-y-2.5 text-sm font-body">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">
                                ${selectedRoom.pricePerNight.toLocaleString()} ×{" "}
                                {nights} night{nights !== 1 ? "s" : ""}
                              </span>
                              <span className="text-foreground">
                                ${subtotal.toLocaleString()}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">
                                Taxes & fees (12%)
                              </span>
                              <span className="text-foreground">
                                ${taxes.toLocaleString()}
                              </span>
                            </div>
                            <Separator />
                            <div className="flex justify-between font-bold">
                              <span className="text-foreground font-display">
                                Total
                              </span>
                              <span className="text-primary font-display text-lg">
                                ${total.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </>
                      )}

                      <Button
                        type="submit"
                        disabled={isLoading || nights < 1}
                        className="w-full gradient-warm text-primary-foreground font-body tracking-wide mt-5 h-11 transition-smooth shadow-welcome hover:shadow-luxury"
                        data-ocid="booking.submit.primary_button"
                      >
                        {isLoading ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                            Confirming…
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            Confirm Reservation
                            <ChevronRight className="w-4 h-4" />
                          </span>
                        )}
                      </Button>

                      <p className="text-xs text-muted-foreground font-body text-center mt-3 flex items-center justify-center gap-1">
                        <Info className="w-3 h-3" />
                        Free cancellation up to 48 hours before check-in
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
