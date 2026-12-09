var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { paginate } from '../common/pagination.js';
import { BOOKING_ROOMS, bookings, isValidDateString, } from './bookings.data.js';
let BookingsService = class BookingsService {
    items = bookings.map((item) => ({ ...item }));
    nextId = this.items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    findAll(query) {
        const { room, date, page, limit } = query;
        if (room !== undefined && room !== '' && !BOOKING_ROOMS.includes(room)) {
            throw new BadRequestException(`room must be one of: ${BOOKING_ROOMS.join(', ')}`);
        }
        if (date !== undefined && date !== '' && !isValidDateString(date)) {
            throw new BadRequestException('date must be a valid date in YYYY-MM-DD format');
        }
        const filtered = this.items.filter((item) => {
            if (room && item.room !== room)
                return false;
            if (date && item.date !== date)
                return false;
            return true;
        });
        return paginate(filtered, page, limit);
    }
    search(q = '', page, limit) {
        const keyword = q.trim().toLowerCase();
        const filtered = keyword
            ? this.items.filter((item) => item.bookedBy.toLowerCase().includes(keyword))
            : this.items;
        return paginate(filtered, page, limit);
    }
    findOne(id) {
        const found = this.items.find((item) => item.id === id);
        if (!found) {
            throw new NotFoundException(`Booking #${id} not found`);
        }
        return found;
    }
    create(dto) {
        const created = {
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
    update(id, dto) {
        const existing = this.findOne(id);
        const updated = Object.assign({}, existing, dto);
        const index = this.items.findIndex((item) => item.id === id);
        this.items[index] = updated;
        return updated;
    }
    remove(id) {
        const index = this.items.findIndex((item) => item.id === id);
        if (index === -1) {
            throw new NotFoundException(`Booking #${id} not found`);
        }
        this.items.splice(index, 1);
    }
};
BookingsService = __decorate([
    Injectable()
], BookingsService);
export { BookingsService };
//# sourceMappingURL=bookings.service.js.map