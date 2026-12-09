import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { paginate, type PaginatedResult } from '../common/pagination.js';
import { menus, type Menu } from './menus.data.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';

@Injectable()
export class MenusService {
  private items: Menu[] = menus.map((item) => ({ ...item }));
  private nextId = this.items.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  findAll(query: {
    shop?: string;
    maxPrice?: string;
    page?: string;
    limit?: string;
  }): PaginatedResult<Menu> {
    const { shop, maxPrice, page, limit } = query;

    let parsedMaxPrice: number | undefined;
    if (maxPrice !== undefined && maxPrice !== '') {
      parsedMaxPrice = Number(maxPrice);
      if (!Number.isInteger(parsedMaxPrice) || parsedMaxPrice < 0) {
        throw new BadRequestException('maxPrice must be an integer greater than or equal to 0');
      }
    }

    const shopFilter = shop?.trim().toLowerCase();
    const filtered = this.items.filter((item) => {
      if (shopFilter && !item.shop.toLowerCase().includes(shopFilter)) return false;
      if (parsedMaxPrice !== undefined && item.price > parsedMaxPrice) return false;
      return true;
    });

    return paginate(filtered, page, limit);
  }

  search(q = '', page?: string, limit?: string): PaginatedResult<Menu> {
    const keyword = q.trim().toLowerCase();
    const filtered = keyword
      ? this.items.filter(
          (item) =>
            item.name.toLowerCase().includes(keyword) ||
            item.shop.toLowerCase().includes(keyword),
        )
      : this.items;
    return paginate(filtered, page, limit);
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
    const updated: Menu = Object.assign({}, existing, dto);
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
