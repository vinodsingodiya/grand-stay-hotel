import Map "mo:core/Map";
import Time "mo:core/Time";
import Common "../types/common";
import BookingTypes "../types/bookings";

module {
  public type Booking = BookingTypes.Booking;
  public type BookingStatus = BookingTypes.BookingStatus;
  public type CreateBookingRequest = BookingTypes.CreateBookingRequest;

  public func createBooking(
    bookings : Map.Map<Common.BookingId, Booking>,
    nextId : Nat,
    req : CreateBookingRequest,
  ) : (Booking, Nat) {
    let id = nextId;
    let booking : Booking = {
      id;
      roomId = req.roomId;
      guestName = req.guestName;
      guestEmail = req.guestEmail;
      guestPhone = req.guestPhone;
      checkIn = req.checkIn;
      checkOut = req.checkOut;
      numberOfGuests = req.numberOfGuests;
      specialRequests = req.specialRequests;
      totalPrice = req.totalPrice;
      status = #Pending;
      stripeSessionId = req.stripeSessionId;
      createdAt = Time.now();
    };
    bookings.add(id, booking);
    (booking, nextId + 1);
  };

  public func getBooking(bookings : Map.Map<Common.BookingId, Booking>, id : Common.BookingId) : ?Booking {
    bookings.get(id);
  };

  public func getBookingsByEmail(bookings : Map.Map<Common.BookingId, Booking>, email : Text) : [Booking] {
    let filtered = bookings.values().filter(func(b : Booking) : Bool { b.guestEmail == email });
    filtered.toArray();
  };

  public func updateBookingStatus(
    bookings : Map.Map<Common.BookingId, Booking>,
    id : Common.BookingId,
    status : BookingStatus,
  ) : Bool {
    switch (bookings.get(id)) {
      case null false;
      case (?booking) {
        bookings.add(id, { booking with status });
        true;
      };
    };
  };

  public func getBookingByStripeSession(bookings : Map.Map<Common.BookingId, Booking>, sessionId : Text) : ?Booking {
    bookings.values().find(func(b : Booking) : Bool { b.stripeSessionId == sessionId });
  };
};
