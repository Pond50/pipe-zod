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
import { MENU_CATEGORIES } from '../menus.data.js';
export class CreateMenuDto {
    name;
    shop;
    category;
    price;
    spicyLevel;
}
__decorate([
    IsString(),
    Length(1, 120),
    __metadata("design:type", String)
], CreateMenuDto.prototype, "name", void 0);
__decorate([
    IsString(),
    Length(1, 60),
    __metadata("design:type", String)
], CreateMenuDto.prototype, "shop", void 0);
__decorate([
    IsString(),
    IsIn(MENU_CATEGORIES),
    __metadata("design:type", String)
], CreateMenuDto.prototype, "category", void 0);
__decorate([
    IsInt(),
    Min(10),
    Max(500),
    __metadata("design:type", Number)
], CreateMenuDto.prototype, "price", void 0);
__decorate([
    IsInt(),
    Min(0),
    Max(5),
    __metadata("design:type", Number)
], CreateMenuDto.prototype, "spicyLevel", void 0);
//# sourceMappingURL=create-menu.dto.js.map