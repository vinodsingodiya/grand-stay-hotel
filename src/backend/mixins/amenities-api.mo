import Map "mo:core/Map";
import Common "../types/common";
import AmenityTypes "../types/amenities";
import AmenitiesLib "../lib/amenities";

mixin (amenities : Map.Map<Common.AmenityId, AmenityTypes.Amenity>) {

  public query func getAmenities() : async [AmenityTypes.Amenity] {
    AmenitiesLib.listAmenities(amenities);
  };

  public query func getAmenity(id : Common.AmenityId) : async ?AmenityTypes.Amenity {
    AmenitiesLib.getAmenity(amenities, id);
  };
};
