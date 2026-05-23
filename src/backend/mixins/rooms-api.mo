import Map "mo:core/Map";
import Common "../types/common";
import RoomTypes "../types/rooms";
import RoomsLib "../lib/rooms";

mixin (rooms : Map.Map<Common.RoomId, RoomTypes.Room>) {

  public query func getRooms() : async [RoomTypes.Room] {
    RoomsLib.listRooms(rooms);
  };

  public query func getRoom(id : Common.RoomId) : async ?RoomTypes.Room {
    RoomsLib.getRoom(rooms, id);
  };

  public query func getAvailableRooms() : async [RoomTypes.Room] {
    RoomsLib.listAvailableRooms(rooms);
  };
};
