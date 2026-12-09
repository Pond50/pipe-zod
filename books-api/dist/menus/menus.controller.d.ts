import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { MenusService } from './menus.service.js';
export declare class MenusController {
    private readonly menusService;
    constructor(menusService: MenusService);
    findAll(shop?: string, maxPrice?: string, page?: string, limit?: string): import("../common/pagination.js").PaginatedResult<import("./menus.data.js").Menu>;
    search(q?: string, page?: string, limit?: string): import("../common/pagination.js").PaginatedResult<import("./menus.data.js").Menu>;
    findOne(id: number): import("./menus.data.js").Menu;
    create(dto: CreateMenuDto): import("./menus.data.js").Menu;
    update(id: number, dto: UpdateMenuDto): import("./menus.data.js").Menu;
    remove(id: number): void;
}
