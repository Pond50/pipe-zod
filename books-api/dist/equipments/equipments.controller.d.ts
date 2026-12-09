import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
import { EquipmentsService } from './equipments.service.js';
export declare class EquipmentsController {
    private readonly equipmentsService;
    constructor(equipmentsService: EquipmentsService);
    findAll(type?: string, status?: string, page?: string, limit?: string): import("../common/pagination.js").PaginatedResult<import("./equipments.data.js").Equipment>;
    search(q?: string, page?: string, limit?: string): import("../common/pagination.js").PaginatedResult<import("./equipments.data.js").Equipment>;
    findOne(id: number): import("./equipments.data.js").Equipment;
    create(dto: CreateEquipmentDto): import("./equipments.data.js").Equipment;
    update(id: number, dto: UpdateEquipmentDto): import("./equipments.data.js").Equipment;
    remove(id: number): void;
}
