var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsIn, IsInt, IsString, Length, Max, Min } from 'class-validator';
import { EQUIPMENT_STATUSES, EQUIPMENT_TYPES, } from '../equipments.data.js';
export class CreateEquipmentDto {
    name;
    type;
    status;
    pricePerDay;
    year;
}
__decorate([
    IsString(),
    Length(1, 120),
    __metadata("design:type", String)
], CreateEquipmentDto.prototype, "name", void 0);
__decorate([
    IsString(),
    IsIn(EQUIPMENT_TYPES),
    __metadata("design:type", String)
], CreateEquipmentDto.prototype, "type", void 0);
__decorate([
    IsString(),
    IsIn(EQUIPMENT_STATUSES),
    __metadata("design:type", String)
], CreateEquipmentDto.prototype, "status", void 0);
__decorate([
    IsInt(),
    Min(0),
    Max(5000),
    __metadata("design:type", Number)
], CreateEquipmentDto.prototype, "pricePerDay", void 0);
__decorate([
    IsInt(),
    Min(2550),
    Max(2569),
    __metadata("design:type", Number)
], CreateEquipmentDto.prototype, "year", void 0);
//# sourceMappingURL=create-equipment.dto.js.map