var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { paginate } from '../common/pagination.js';
import { menus } from './menus.data.js';
let MenusService = class MenusService {
    items = menus.map((item) => ({ ...item }));
    nextId = this.items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    findAll(query) {
        const { shop, maxPrice, page, limit } = query;
        let parsedMaxPrice;
        if (maxPrice !== undefined && maxPrice !== '') {
            parsedMaxPrice = Number(maxPrice);
            if (!Number.isInteger(parsedMaxPrice) || parsedMaxPrice < 0) {
                throw new BadRequestException('maxPrice must be an integer greater than or equal to 0');
            }
        }
        const shopFilter = shop?.trim().toLowerCase();
        const filtered = this.items.filter((item) => {
            if (shopFilter && !item.shop.toLowerCase().includes(shopFilter))
                return false;
            if (parsedMaxPrice !== undefined && item.price > parsedMaxPrice)
                return false;
            return true;
        });
        return paginate(filtered, page, limit);
    }
    search(q = '', page, limit) {
        const keyword = q.trim().toLowerCase();
        const filtered = keyword
            ? this.items.filter((item) => item.name.toLowerCase().includes(keyword) ||
                item.shop.toLowerCase().includes(keyword))
            : this.items;
        return paginate(filtered, page, limit);
    }
    findOne(id) {
        const found = this.items.find((item) => item.id === id);
        if (!found) {
            throw new NotFoundException(`Menu #${id} not found`);
        }
        return found;
    }
    create(dto) {
        const created = {
            id: this.nextId++,
            name: dto.name,
            shop: dto.shop,
            category: dto.category,
            price: dto.price,
            spicyLevel: dto.spicyLevel,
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
            throw new NotFoundException(`Menu #${id} not found`);
        }
        this.items.splice(index, 1);
    }
};
MenusService = __decorate([
    Injectable()
], MenusService);
export { MenusService };
//# sourceMappingURL=menus.service.js.map