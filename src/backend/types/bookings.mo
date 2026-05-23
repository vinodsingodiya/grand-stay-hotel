import Common "common";

module {
  public type BookingStatus = {
    #Pending;
    #Confirmed;
    #Cancelled;
  };

  public type Booking = {
    id : Common.BookingId;
    roomId : Common.RoomId;
    guestName : Text;
    guestEmail : Text;
    guestPhone : Text;
    checkIn : Text; // ISO date string "YYYY-MM-DD"
    checkOut : Text; // ISO date string "YYYY-MM-DD"
    numberOfGuests : Nat;
    specialRequests : Text;
    totalPrice : Nat; // in cents
    status : BookingStatus;
    stripeSessionId : Text;
    createdAt : Common.Timestamp;
  };

  public type CreateBookingRequest = {
    roomId : Common.RoomId;
    guestName : Text;
    guestEmail : Text;
    guestPhone : Text;
    checkIn : Text;
    checkOut : Text;
    numberOfGuests : Nat;
    specialRequests : Text;
    totalPrice : Nat;
    stripeSessionId : Text;
  };
};
