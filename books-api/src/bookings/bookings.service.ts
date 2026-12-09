import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { paginate, type PaginatedResult } from '../common/pagination.js';
import {
  BOOKING_ROOMS,
  bookings,
  isValidDateString,
  type Booking,
  type BookingRoom,
} from './bookings.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = bookings.map((item) => ({ ...item }));
  private nextId = this.items.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  findAll(query: {
    room?: string;
    date?: string;
    page?: string;
    limit?: string;
  }): PaginatedResult<Booking> {
    const { room, date, page, limit } = query;

    if (room !== undefined && room !== '' && !BOOKING_ROOMS.includes(room as BookingRoom)) {
      throw new BadRequestException(
        `room must be one of: ${BOOKING_ROOMS.join(', ')}`,
      );
    }

    if (date !== undefined && date !== '' && !isValidDateString(date)) {
      throw new BadRequestException('date must be a valid date in YYYY-MM-DD format');
    }

    const filtered = this.items.filter((item) => {
      if (room && item.room !== room) return false;
      if (date && item.date !== date) return false;
      return true;
    });

    return paginate(filtered, page, limit);
  }

  search(q = '', page?: string, limit?: string): PaginatedResult<Booking> {
    const keyword = q.trim().toLowerCase();
    const filtered = keyword
      ? this.items.filter((item) => item.bookedBy.toLowerCase().includes(keyword))
      : this.items;
    return paginate(filtered, page, limit);
  }

  findOne(id: number): Booking {
    const found = this.items.find((item) => item.id === id);
    if (!found) {
      throw new NotFoundException(`Booking #${id} not found`);
    }
    return found;
  }

  create(dto: CreateBookingDto): Booking {
    const created: Booking = {
      id: this.nextId++,
      room: dto.room,
      bookedBy: dto.bookedBy,
      date: dto.date,
      startHour: dto.startHour,
      hours: dto.hours,
    };
    this.items.push(created);
    return created;
  }

  update(id: number, dto: UpdateBookingDto): Booking {
    const existing = this.findOne(id);
    const updated: Booking = Object.assign({}, existing, dto);
    const index = this.items.findIndex((item) => item.id === id);
    this.items[index] = updated;
    return updated;
  }

  remove(id: number): void {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Booking #${id} not found`);
    }
    this.items.splice(index, 1);
  }
}
