import Common "common";

module {
  public type Amenity = {
    id : Common.AmenityId;
    name : Text;
    description : Text;
    icon : Text;
    imageUrl : ?Text;
  };
};
