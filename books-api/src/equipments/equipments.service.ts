import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { paginate, type PaginatedResult } from '../common/pagination.js';
import {
  EQUIPMENT_STATUSES,
  EQUIPMENT_TYPES,
  equipments,
  type Equipment,
  type EquipmentStatus,
  type EquipmentType,
} from './equipments.data.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = equipments.map((item) => ({ ...item }));
  private nextId = this.items.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  findAll(query: {
    type?: string;
    status?: string;
    page?: string;
    limit?: string;
  }): PaginatedResult<Equipment> {
    const { type, status, page, limit } = query;

    if (type !== undefined && type !== '' && !EQUIPMENT_TYPES.includes(type as EquipmentType)) {
      throw new BadRequestException(
        `type must be one of: ${EQUIPMENT_TYPES.join(', ')}`,
      );
    }

    if (
      status !== undefined &&
      status !== '' &&
      !EQUIPMENT_STATUSES.includes(status as EquipmentStatus)
    ) {
      throw new BadRequestException(
        `status must be one of: ${EQUIPMENT_STATUSES.join(', ')}`,
      );
    }

    const filtered = this.items.filter((item) => {
      if (type && item.type !== type) return false;
      if (status && item.status !== status) return false;
      return true;
    });

    return paginate(filtered, page, limit);
  }

  search(q = '', page?: string, limit?: string): PaginatedResult<Equipment> {
    const keyword = q.trim().toLowerCase();
    const filtered = keyword
      ? this.items.filter((item) => item.name.toLowerCase().includes(keyword))
      : this.items;
    return paginate(filtered, page, limit);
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
