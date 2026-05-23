// Hotel domain types

export type RoomType = "standard" | "deluxe" | "suite" | "penthouse";

export interface Room {
  id: number;
  name: string;
  type: RoomType;
  description: string;
  pricePerNight: number;
  capacity: number;
  size: number; // sq ft
  amenities: string[];
  images: string[];
  available: boolean;
  featured: boolean;
}

export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

export interface Booking {
  id: string;
  roomId: number;
  guestName: string;
  guestEmail: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalAmount: number;
  status: BookingStatus;
  createdAt: string;
}

export interface CreateBookingRequest {
  roomId: number;
  guestName: string;
  guestEmail: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export interface Amenity {
  id: number;
  name: string;
  description: string;
  category: string;
  icon: string;
}

export interface ContactInquiry {
  id: number;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface CreateInquiryRequest {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

// Frontend utility types
export interface DateRange {
  checkIn: string;
  checkOut: string;
}

export interface BookingFormData extends CreateBookingRequest {
  specialRequests?: string;
}
