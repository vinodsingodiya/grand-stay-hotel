import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type BookingId = bigint;
export type Timestamp = bigint;
export interface CreateBookingRequest {
    checkIn: string;
    specialRequests: string;
    guestName: string;
    guestEmail: string;
    checkOut: string;
    guestPhone: string;
    stripeSessionId: string;
    roomId: RoomId;
    totalPrice: bigint;
    numberOfGuests: bigint;
}
export interface Amenity {
    id: AmenityId;
    icon: string;
    name: string;
    description: string;
    imageUrl?: string;
}
export type RoomId = bigint;
export interface Room {
    id: RoomId;
    imageUrls: Array<string>;
    pricePerNight: bigint;
    name: string;
    description: string;
    amenities: Array<string>;
    available: boolean;
    capacityChildren: bigint;
    capacityAdults: bigint;
    roomType: RoomType;
}
export type AmenityId = bigint;
export type InquiryId = bigint;
export interface Booking {
    id: BookingId;
    status: BookingStatus;
    checkIn: string;
    specialRequests: string;
    createdAt: Timestamp;
    guestName: string;
    guestEmail: string;
    checkOut: string;
    guestPhone: string;
    stripeSessionId: string;
    roomId: RoomId;
    totalPrice: bigint;
    numberOfGuests: bigint;
}
export interface CreateInquiryRequest {
    subject: string;
    name: string;
    email: string;
    message: string;
}
export interface ContactInquiry {
    id: InquiryId;
    subject: string;
    name: string;
    createdAt: Timestamp;
    email: string;
    message: string;
}
export enum BookingStatus {
    Confirmed = "Confirmed",
    Cancelled = "Cancelled",
    Pending = "Pending"
}
export enum RoomType {
    Suite = "Suite",
    Presidential = "Presidential",
    Deluxe = "Deluxe",
    Standard = "Standard"
}
export interface backendInterface {
    createBooking(req: CreateBookingRequest): Promise<Booking>;
    createCheckoutSession(bookingId: BookingId, successUrl: string, cancelUrl: string): Promise<string>;
    getAmenities(): Promise<Array<Amenity>>;
    getAmenity(id: AmenityId): Promise<Amenity | null>;
    getAvailableRooms(): Promise<Array<Room>>;
    getBooking(id: BookingId): Promise<Booking | null>;
    getBookingByStripeSession(sessionId: string): Promise<Booking | null>;
    getBookingsByEmail(email: string): Promise<Array<Booking>>;
    getInquiries(): Promise<Array<ContactInquiry>>;
    getRoom(id: RoomId): Promise<Room | null>;
    getRooms(): Promise<Array<Room>>;
    getStripeSessionStatus(sessionId: string): Promise<string>;
    submitInquiry(req: CreateInquiryRequest): Promise<ContactInquiry>;
    updateBookingStatus(id: BookingId, status: BookingStatus): Promise<boolean>;
}
