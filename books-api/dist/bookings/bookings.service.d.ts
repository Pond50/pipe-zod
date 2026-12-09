import { type PaginatedResult } from '../common/pagination.js';
import { type Booking } from './bookings.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';
export declare class BookingsService {
    private items;
    private nextId;
    findAll(query: {
        room?: string;
        date?: string;
        page?: string;
        limit?: string;
    }): PaginatedResult<Booking>;
    search(q?: string, page?: string, limit?: string): PaginatedResult<Booking>;
    findOne(id: number): Booking;
    create(dto: CreateBookingDto): Booking;
    update(id: number, dto: UpdateBookingDto): Booking;
    remove(id: number): void;
}
