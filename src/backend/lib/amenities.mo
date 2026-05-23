import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Common "../types/common";
import AmenityTypes "../types/amenities";

module {
  public type Amenity = AmenityTypes.Amenity;

  public func seedAmenities(amenities : Map.Map<Common.AmenityId, Amenity>, startId : Nat) : Nat {
    let data : [(Nat, Amenity)] = [
      (startId + 0, { id = startId + 0; name = "Spa & Wellness Center"; description = "Indulge in a full range of rejuvenating treatments at our world-class spa, including massages, facials, and hydrotherapy."; icon = "🧖"; imageUrl = ?"https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600" }),
      (startId + 1, { id = startId + 1; name = "Swimming Pool"; description = "Take a dip in our heated outdoor infinity pool with panoramic views, open daily from 7 AM to 10 PM."; icon = "🏊"; imageUrl = ?"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600" }),
      (startId + 2, { id = startId + 2; name = "Fitness Center"; description = "Stay on top of your fitness routine in our state-of-the-art gym, equipped with cardio machines, free weights, and personal training on request."; icon = "🏋️"; imageUrl = ?"https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600" }),
      (startId + 3, { id = startId + 3; name = "Fine Dining Restaurant"; description = "Savor exceptional cuisine at our award-winning restaurant, featuring locally sourced ingredients and an extensive wine cellar curated by our sommelier."; icon = "🍽️"; imageUrl = ?"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600" }),
      (startId + 4, { id = startId + 4; name = "Concierge Service"; description = "Our dedicated concierge team is available 24/7 to assist with reservations, local recommendations, transport arrangements, and any special requests."; icon = "🛎️"; imageUrl = null }),
      (startId + 5, { id = startId + 5; name = "Room Service"; description = "Enjoy our extensive menu delivered directly to your room, available around the clock for your comfort and convenience."; icon = "🍳"; imageUrl = null }),
      (startId + 6, { id = startId + 6; name = "Valet Parking"; description = "Arrive in style with our complimentary valet parking service, available for all hotel guests throughout their stay."; icon = "🚗"; imageUrl = null }),
      (startId + 7, { id = startId + 7; name = "High-Speed WiFi"; description = "Stay connected with complimentary high-speed fiber WiFi throughout all public areas and guest rooms, with speeds up to 500 Mbps."; icon = "📶"; imageUrl = null }),
      (startId + 8, { id = startId + 8; name = "Cocktail Bar & Lounge"; description = "Unwind at our sophisticated bar and lounge, offering signature cocktails, premium spirits, fine wines, and light bites in an elegant setting."; icon = "🍸"; imageUrl = ?"https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600" }),
      (startId + 9, { id = startId + 9; name = "Conference & Events Center"; description = "Host memorable meetings and events in our versatile conference facilities, equipped with the latest AV technology and supported by our expert events team."; icon = "🏛️"; imageUrl = ?"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600" }),
    ];

    for ((id, amenity) in data.vals()) {
      amenities.add(id, amenity);
    };

    startId + 10;
  };

  public func listAmenities(amenities : Map.Map<Common.AmenityId, Amenity>) : [Amenity] {
    amenities.values().toArray();
  };

  public func getAmenity(amenities : Map.Map<Common.AmenityId, Amenity>, id : Common.AmenityId) : ?Amenity {
    amenities.get(id);
  };
};
