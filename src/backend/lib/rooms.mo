import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Common "../types/common";
import RoomTypes "../types/rooms";

module {
  public type Room = RoomTypes.Room;
  public type RoomType = RoomTypes.RoomType;

  public func seedRooms(rooms : Map.Map<Common.RoomId, Room>, startId : Nat) : Nat {
    let data : [(Nat, Room)] = [
      (
        startId + 0,
        {
          id = startId + 0;
          name = "Classic Standard Room";
          roomType = #Standard;
          description = "A comfortable and well-appointed room featuring modern furnishings, a plush queen bed, and a private bathroom. Perfect for solo travelers or couples seeking a cozy retreat.";
          capacityAdults = 2;
          capacityChildren = 1;
          pricePerNight = 15000; // $150.00
          amenities = ["WiFi", "Air Conditioning", "Flat-screen TV", "Mini Fridge", "Safe"];
          imageUrls = ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800"];
          available = true;
        },
      ),
      (
        startId + 1,
        {
          id = startId + 1;
          name = "Garden View Standard";
          roomType = #Standard;
          description = "Relax in this tranquil standard room overlooking our lush gardens. Features a comfortable king bed, modern bathroom with rainfall shower, and serene garden views.";
          capacityAdults = 2;
          capacityChildren = 2;
          pricePerNight = 17500; // $175.00
          amenities = ["WiFi", "Air Conditioning", "Flat-screen TV", "Coffee Maker", "Garden View"];
          imageUrls = ["https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800"];
          available = true;
        },
      ),
      (
        startId + 2,
        {
          id = startId + 2;
          name = "Deluxe City View";
          roomType = #Deluxe;
          description = "Experience elevated luxury in this spacious deluxe room with stunning panoramic city views. Featuring a king bed, marble bathroom, minibar, and a private seating area.";
          capacityAdults = 2;
          capacityChildren = 1;
          pricePerNight = 25000; // $250.00
          amenities = ["WiFi", "Air Conditioning", "Minibar", "Espresso Machine", "City View", "Bathrobe & Slippers", "Safe"];
          imageUrls = ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800"];
          available = true;
        },
      ),
      (
        startId + 3,
        {
          id = startId + 3;
          name = "Deluxe Pool Side";
          roomType = #Deluxe;
          description = "Enjoy direct pool access from this beautifully designed deluxe room. Features a king bed, luxurious en-suite bathroom with soaking tub, and a private terrace overlooking the pool.";
          capacityAdults = 2;
          capacityChildren = 2;
          pricePerNight = 30000; // $300.00
          amenities = ["WiFi", "Air Conditioning", "Minibar", "Pool Access", "Private Terrace", "Soaking Tub", "Premium Toiletries"];
          imageUrls = ["https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800"];
          available = true;
        },
      ),
      (
        startId + 4,
        {
          id = startId + 4;
          name = "Junior Suite";
          roomType = #Suite;
          description = "Our Junior Suite offers a separate living area and bedroom, perfect for extended stays or those wanting extra space. Includes a king bed, large marble bathroom with rain shower and soaking tub.";
          capacityAdults = 3;
          capacityChildren = 2;
          pricePerNight = 45000; // $450.00
          amenities = ["WiFi", "Air Conditioning", "Minibar", "Living Area", "Soaking Tub", "Nespresso Machine", "Turndown Service", "Safe"];
          imageUrls = ["https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800"];
          available = true;
        },
      ),
      (
        startId + 5,
        {
          id = startId + 5;
          name = "Ocean View Suite";
          roomType = #Suite;
          description = "Wake up to breathtaking ocean views in this magnificent suite. Features a master bedroom, spacious living room, gourmet kitchenette, and a wraparound balcony perfect for watching sunsets.";
          capacityAdults = 4;
          capacityChildren = 2;
          pricePerNight = 55000; // $550.00
          amenities = ["WiFi", "Air Conditioning", "Full Minibar", "Ocean View", "Private Balcony", "Gourmet Kitchenette", "Butler Service", "Premium Sound System"];
          imageUrls = ["https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800"];
          available = true;
        },
      ),
      (
        startId + 6,
        {
          id = startId + 6;
          name = "Family Deluxe Suite";
          roomType = #Suite;
          description = "Designed for families, this spacious suite features two bedrooms, a comfortable living area, and two full bathrooms. Kids will love the dedicated entertainment zone with games and movies.";
          capacityAdults = 4;
          capacityChildren = 4;
          pricePerNight = 50000; // $500.00
          amenities = ["WiFi", "Air Conditioning", "Two Bedrooms", "Two Bathrooms", "Kids Entertainment Zone", "Baby Cot Available", "Minibar", "Board Games"];
          imageUrls = ["https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800"];
          available = true;
        },
      ),
      (
        startId + 7,
        {
          id = startId + 7;
          name = "Grand Presidential Suite";
          roomType = #Presidential;
          description = "The ultimate in luxury, our Presidential Suite spans the entire top floor with 360-degree views. Features three bedrooms, a grand living room, full dining area, private gym, and dedicated butler service.";
          capacityAdults = 6;
          capacityChildren = 3;
          pricePerNight = 80000; // $800.00
          amenities = ["WiFi", "Air Conditioning", "Three Bedrooms", "Private Gym", "Butler Service", "Grand Piano", "Private Bar", "Jacuzzi", "Panoramic Views", "Luxury Car Transfer"];
          imageUrls = ["https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800"];
          available = true;
        },
      ),
      (
        startId + 8,
        {
          id = startId + 8;
          name = "Honeymoon Suite";
          roomType = #Suite;
          description = "Celebrate romance in our exquisitely designed Honeymoon Suite. Featuring a canopied king bed, champagne on arrival, private hot tub on the balcony, and rose petal turndown service.";
          capacityAdults = 2;
          capacityChildren = 0;
          pricePerNight = 60000; // $600.00
          amenities = ["WiFi", "Air Conditioning", "Private Hot Tub", "Champagne on Arrival", "Rose Petal Service", "Couples Massage Package", "Panoramic Views", "Premium Minibar"];
          imageUrls = ["https://images.unsplash.com/photo-1444201983204-c43cbd584d93?w=800"];
          available = true;
        },
      ),
      (
        startId + 9,
        {
          id = startId + 9;
          name = "Executive Business Room";
          roomType = #Deluxe;
          description = "Designed for the modern business traveler, this deluxe room features a dedicated work desk, high-speed fiber internet, and access to the Executive Lounge with complimentary breakfast and evening cocktails.";
          capacityAdults = 2;
          capacityChildren = 0;
          pricePerNight = 35000; // $350.00
          amenities = ["WiFi", "Air Conditioning", "Executive Lounge Access", "Complimentary Breakfast", "Work Desk", "Printer Access", "Minibar", "Evening Cocktails"];
          imageUrls = ["https://images.unsplash.com/photo-1615874694520-474822394e73?w=800"];
          available = true;
        },
      ),
    ];

    for ((id, room) in data.vals()) {
      rooms.add(id, room);
    };

    startId + 10;
  };

  public func listRooms(rooms : Map.Map<Common.RoomId, Room>) : [Room] {
    rooms.values().toArray();
  };

  public func getRoom(rooms : Map.Map<Common.RoomId, Room>, id : Common.RoomId) : ?Room {
    rooms.get(id);
  };

  public func listAvailableRooms(rooms : Map.Map<Common.RoomId, Room>) : [Room] {
    rooms.values().filter(func(r : Room) : Bool { r.available }).toArray();
  };
};
