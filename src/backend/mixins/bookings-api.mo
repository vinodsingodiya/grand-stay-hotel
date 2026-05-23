import Map "mo:core/Map";
import Common "../types/common";
import BookingTypes "../types/bookings";
import BookingsLib "../lib/bookings";

mixin (bookings : Map.Map<Common.BookingId, BookingTypes.Booking>) {

  public shared func createBooking(req : BookingTypes.CreateBookingRequest) : async BookingTypes.Booking {
    let nextId = bookings.size();
    let (booking, _) = BookingsLib.createBooking(bookings, nextId, req);
    booking;
  };

  public query func getBooking(id : Common.BookingId) : async ?BookingTypes.Booking {
    BookingsLib.getBooking(bookings, id);
  };

  public query func getBookingsByEmail(email : Text) : async [BookingTypes.Booking] {
    BookingsLib.getBookingsByEmail(bookings, email);
  };

  public shared func updateBookingStatus(id : Common.BookingId, status : BookingTypes.BookingStatus) : async Bool {
    BookingsLib.updateBookingStatus(bookings, id, status);
  };

  public query func getBookingByStripeSession(sessionId : Text) : async ?BookingTypes.Booking {
    BookingsLib.getBookingByStripeSession(bookings, sessionId);
  };

  // Creates a Stripe Checkout Session via IC HTTP outcall.
  // Returns raw JSON from Stripe API — frontend parses the `url` field to redirect.
  public shared func createCheckoutSession(bookingId : Common.BookingId, successUrl : Text, cancelUrl : Text) : async Text {
    switch (BookingsLib.getBooking(bookings, bookingId)) {
      case null { "{\"error\":\"booking not found\"}" };
      case (?booking) {
        let body : Text = "payment_method_types[]=card"
          # "&mode=payment"
          # "&line_items[0][price_data][currency]=usd"
          # "&line_items[0][price_data][unit_amount]=" # booking.totalPrice.toText()
          # "&line_items[0][price_data][product_data][name]=Hotel%20Booking"
          # "&line_items[0][quantity]=1"
          # "&success_url=" # successUrl
          # "&cancel_url=" # cancelUrl
          # "&metadata[booking_id]=" # bookingId.toText();
        await _stripePost("https://api.stripe.com/v1/checkout/sessions", body);
      };
    };
  };

  // Polls Stripe for the status of a checkout session.
  // Returns raw JSON — frontend parses `payment_status` field.
  public shared func getStripeSessionStatus(sessionId : Text) : async Text {
    await _stripeGet("https://api.stripe.com/v1/checkout/sessions/" # sessionId);
  };

  // Internal helpers — IC HTTP outcall wrappers for Stripe API.
  private func _stripePost(url : Text, body : Text) : async Text {
    let ic : actor {
      http_request : shared {
        url : Text;
        max_response_bytes : ?Nat64;
        headers : [{ name : Text; value : Text }];
        body : ?Blob;
        method : { #get; #post; #head };
        transform : ?{
          function : shared query ({
            context : Blob;
            response : {
              status : Nat;
              headers : [{ name : Text; value : Text }];
              body : Blob;
            };
          }) -> async {
            status : Nat;
            headers : [{ name : Text; value : Text }];
            body : Blob;
          };
          context : Blob;
        };
      } -> async {
        status : Nat;
        headers : [{ name : Text; value : Text }];
        body : Blob;
      };
    } = actor "aaaaa-aa";

    let bodyBlob = body.encodeUtf8();
    let response = await ic.http_request({
      url;
      max_response_bytes = ?2000;
      headers = [
        { name = "Authorization"; value = "Bearer STRIPE_SECRET_KEY" },
        { name = "Content-Type"; value = "application/x-www-form-urlencoded" },
      ];
      body = ?bodyBlob;
      method = #post;
      transform = null;
    });
    switch (response.body.decodeUtf8()) {
      case (?text) text;
      case null "";
    };
  };

  private func _stripeGet(url : Text) : async Text {
    let ic : actor {
      http_request : shared {
        url : Text;
        max_response_bytes : ?Nat64;
        headers : [{ name : Text; value : Text }];
        body : ?Blob;
        method : { #get; #post; #head };
        transform : ?{
          function : shared query ({
            context : Blob;
            response : {
              status : Nat;
              headers : [{ name : Text; value : Text }];
              body : Blob;
            };
          }) -> async {
            status : Nat;
            headers : [{ name : Text; value : Text }];
            body : Blob;
          };
          context : Blob;
        };
      } -> async {
        status : Nat;
        headers : [{ name : Text; value : Text }];
        body : Blob;
      };
    } = actor "aaaaa-aa";

    let response = await ic.http_request({
      url;
      max_response_bytes = ?2000;
      headers = [
        { name = "Authorization"; value = "Bearer STRIPE_SECRET_KEY" },
      ];
      body = null;
      method = #get;
      transform = null;
    });
    switch (response.body.decodeUtf8()) {
      case (?text) text;
      case null "";
    };
  };
};
