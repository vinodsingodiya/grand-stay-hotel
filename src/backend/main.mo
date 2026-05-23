import Map "mo:core/Map";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import Common "types/common";
import RoomTypes "types/rooms";
import BookingTypes "types/bookings";
import AmenityTypes "types/amenities";
import InquiryTypes "types/inquiries";
import RoomsLib "lib/rooms";
import AmenitiesLib "lib/amenities";
import RoomsApi "mixins/rooms-api";
import BookingsApi "mixins/bookings-api";
import AmenitiesApi "mixins/amenities-api";
import InquiriesApi "mixins/inquiries-api";

actor {
  // Object storage infrastructure
  include MixinObjectStorage();

  // Rooms state — seeded once at actor init
  let rooms = Map.empty<Common.RoomId, RoomTypes.Room>();
  var _nextRoomId : Nat = RoomsLib.seedRooms(rooms, 0);

  // Bookings state
  let bookings = Map.empty<Common.BookingId, BookingTypes.Booking>();

  // Amenities state — seeded once at actor init
  let amenities = Map.empty<Common.AmenityId, AmenityTypes.Amenity>();
  var _nextAmenityId : Nat = AmenitiesLib.seedAmenities(amenities, 0);

  // Inquiries state
  let inquiries = Map.empty<Common.InquiryId, InquiryTypes.ContactInquiry>();

  // Mixin composition
  include RoomsApi(rooms);
  include BookingsApi(bookings);
  include AmenitiesApi(amenities);
  include InquiriesApi(inquiries);
};
