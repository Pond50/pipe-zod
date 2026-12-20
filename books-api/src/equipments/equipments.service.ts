import { Injectable, NotFoundException } from '@nestjs/common';
import { paginate, type PaginatedResult } from '../common/pagination.js';
import {
  equipments,
  type Equipment,
} from './equipments.data.js';
import type {
  CreateEquipmentDto,
  QueryEquipmentsDto,
  SearchEquipmentsDto,
  UpdateEquipmentDto,
} from './schemas/equipment.schema.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = equipments.map((item) => ({ ...item }));
  private nextId = this.items.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  findAll(query: QueryEquipmentsDto): PaginatedResult<Equipment> {
    const { type, status, page, limit } = query;

    const filtered = this.items.filter((item) => {
      if (type && item.type !== type) return false;
      if (status && item.status !== status) return false;
      return true;
    });

    return paginate(filtered, String(page), String(limit));
  }

  search(query: SearchEquipmentsDto): PaginatedResult<Equipment> {
    const keyword = query.q.toLowerCase();
    const filtered = this.items.filter((item) => item.name.toLowerCase().includes(keyword));
    return paginate(filtered, String(query.page), String(query.limit));
  }

  findOne(id: number): Equipment {
    const found = this.items.find((item) => item.id === id);
    if (!found) {
      throw new NotFoundException(`Equipment #${id} not found`);
    }
    return found;
  }

  create(dto: CreateEquipmentDto): Equipment {
    const created: Equipment = {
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

  update(id: number, dto: UpdateEquipmentDto): Equipment {
    const existing = this.findOne(id);
    const updated: Equipment = Object.assign({}, existing, dto);
    const index = this.items.findIndex((item) => item.id === id);
    this.items[index] = updated;
    return updated;
  }

  remove(id: number): void {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Equipment #${id} not found`);
    }
    this.items.splice(index, 1);
  }
}
