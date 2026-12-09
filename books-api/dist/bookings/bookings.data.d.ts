export declare const BOOKING_ROOMS: readonly ["R301", "R302", "R401", "R402"];
export type BookingRoom = (typeof BOOKING_ROOMS)[number];
export type Booking = {
    id: number;
    room: BookingRoom;
    bookedBy: string;
    date: string;
    startHour: number;
    hours: number;
};
export declare function isValidDateString(value: string): boolean;
export declare const bookings: Booking[];
