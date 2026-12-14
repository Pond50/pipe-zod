import { Injectable, NotFoundException } from '@nestjs/common';
import { paginate, type PaginatedResult } from '../common/pagination.js';
import { createZodBadRequestException } from '../common/pipes/zod-validations.pipe.js';
import { menus, type Menu } from './menus.data.js';
import {
  CreateMenuSchema,
  type CreateMenuDto,
  type QueryMenusDto,
  type SearchMenusDto,
  type UpdateMenuDto,
} from './schemas/menu.schema.js';

@Injectable()
export class MenusService {
  private items: Menu[] = menus.map((item) => ({ ...item }));
  private nextId =
    this.items.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  findAll(query: QueryMenusDto): PaginatedResult<Menu> {
    const { category, maxPrice, page, limit } = query;
    const filtered = this.items.filter((item) => {
      if (category && item.category !== category) return false;
      if (maxPrice !== undefined && item.price > maxPrice) return false;
      return true;
    });

    return paginate(filtered, String(page), String(limit));
  }

  search(query: SearchMenusDto): PaginatedResult<Menu> {
    const keyword = query.q.toLowerCase();
    const filtered = this.items.filter(
      (item) =>
        item.name.toLowerCase().includes(keyword) ||
        item.shop.toLowerCase().includes(keyword),
    );
    return paginate(filtered, String(query.page), String(query.limit));
  }

  findOne(id: number): Menu {
    const found = this.items.find((item) => item.id === id);
    if (!found) {
      throw new NotFoundException(`Menu #${id} not found`);
    }
    return found;
  }

  create(dto: CreateMenuDto): Menu {
    const created: Menu = {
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

  update(id: number, dto: UpdateMenuDto): Menu {
    const existing = this.findOne(id);
    const attributes = {
      name: existing.name,
      shop: existing.shop,
      category: existing.category,
      price: existing.price,
      spicyLevel: existing.spicyLevel,
      ...dto,
    };
    const validation = CreateMenuSchema.safeParse(attributes);
    if (!validation.success) {
      throw createZodBadRequestException(validation.error);
    }
    const updated: Menu = { id: existing.id, ...validation.data };
    const index = this.items.findIndex((item) => item.id === id);
    this.items[index] = updated;
    return updated;
  }

  remove(id: number): void {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Menu #${id} not found`);
    }
    this.items.splice(index, 1);
  }
}
