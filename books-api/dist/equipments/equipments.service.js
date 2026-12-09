var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { paginate } from '../common/pagination.js';
import { EQUIPMENT_STATUSES, EQUIPMENT_TYPES, equipments, } from './equipments.data.js';
let EquipmentsService = class EquipmentsService {
    items = equipments.map((item) => ({ ...item }));
    nextId = this.items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    findAll(query) {
        const { type, status, page, limit } = query;
        if (type !== undefined && type !== '' && !EQUIPMENT_TYPES.includes(type)) {
            throw new BadRequestException(`type must be one of: ${EQUIPMENT_TYPES.join(', ')}`);
        }
        if (status !== undefined &&
            status !== '' &&
            !EQUIPMENT_STATUSES.includes(status)) {
            throw new BadRequestException(`status must be one of: ${EQUIPMENT_STATUSES.join(', ')}`);
        }
        const filtered = this.items.filter((item) => {
            if (type && item.type !== type)
                return false;
            if (status && item.status !== status)
                return false;
            return true;
        });
        return paginate(filtered, page, limit);
    }
    search(q = '', page, limit) {
        const keyword = q.trim().toLowerCase();
        const filtered = keyword
            ? this.items.filter((item) => item.name.toLowerCase().includes(keyword))
            : this.items;
        return paginate(filtered, page, limit);
    }
    findOne(id) {
        const found = this.items.find((item) => item.id === id);
        if (!found) {
            throw new NotFoundException(`Equipment #${id} not found`);
        }
        return found;
    }
    create(dto) {
        const created = {
            id: this.nextId++,
            name: dto.name,
            type: dto.type,
            status: dto.status,
            pricePerDay: dto.pricePerDay,
            year: dto.year,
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
            throw new NotFoundException(`Equipment #${id} not found`);
        }
        this.items.splice(index, 1);
    }
};
EquipmentsService = __decorate([
    Injectable()
], EquipmentsService);
export { EquipmentsService };
//# sourceMappingURL=equipments.service.js.map