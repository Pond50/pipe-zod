import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    findAll(room?: string, date?: string, page?: string, limit?: string): import("../common/pagination.js").PaginatedResult<import("./bookings.data.js").Booking>;
    search(q?: string, page?: string, limit?: string): import("../common/pagination.js").PaginatedResult<import("./bookings.data.js").Booking>;
    findOne(id: number): import("./bookings.data.js").Booking;
    create(dto: CreateBookingDto): import("./bookings.data.js").Booking;
    update(id: number, dto: UpdateBookingDto): import("./bookings.data.js").Booking;
    remove(id: number): void;
}
