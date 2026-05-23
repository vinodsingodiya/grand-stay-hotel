import Common "common";

module {
  public type RoomType = {
    #Standard;
    #Deluxe;
    #Suite;
    #Presidential;
  };

  public type Room = {
    id : Common.RoomId;
    name : Text;
    roomType : RoomType;
    description : Text;
    capacityAdults : Nat;
    capacityChildren : Nat;
    pricePerNight : Nat; // in cents
    amenities : [Text];
    imageUrls : [Text];
    available : Bool;
  };
};
