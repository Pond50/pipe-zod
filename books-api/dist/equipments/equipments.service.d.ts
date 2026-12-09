import { type PaginatedResult } from '../common/pagination.js';
import { type Equipment } from './equipments.data.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
export declare class EquipmentsService {
    private items;
    private nextId;
    findAll(query: {
        type?: string;
        status?: string;
        page?: string;
        limit?: string;
    }): PaginatedResult<Equipment>;
    search(q?: string, page?: string, limit?: string): PaginatedResult<Equipment>;
    findOne(id: number): Equipment;
    create(dto: CreateEquipmentDto): Equipment;
    update(id: number, dto: UpdateEquipmentDto): Equipment;
    remove(id: number): void;
}
