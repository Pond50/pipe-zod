import { Injectable, NotFoundException } from '@nestjs/common';
import { paginate, type PaginatedResult } from '../common/pagination.js';
import {
  bookings,
  type Booking,
} from './bookings.data.js';
import type {
  CreateBookingDto,
  QueryBookingsDto,
  SearchBookingsDto,
  UpdateBookingDto,
} from './schemas/booking.schema.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = bookings.map((item) => ({ ...item }));
  private nextId = this.items.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  findAll(query: QueryBookingsDto): PaginatedResult<Booking> {
    const { room, date, page, limit } = query;

    const filtered = this.items.filter((item) => {
      if (room && item.room !== room) return false;
      if (date && item.date !== date) return false;
      return true;
    });

    return paginate(filtered, String(page), String(limit));
  }

  search(query: SearchBookingsDto): PaginatedResult<Booking> {
    const keyword = query.q.toLowerCase();
    const filtered = this.items.filter((item) => item.bookedBy.toLowerCase().includes(keyword));
    return paginate(filtered, String(query.page), String(query.limit));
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
