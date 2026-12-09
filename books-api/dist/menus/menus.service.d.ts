import { type PaginatedResult } from '../common/pagination.js';
import { type Menu } from './menus.data.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
export declare class MenusService {
    private items;
    private nextId;
    findAll(query: {
        shop?: string;
        maxPrice?: string;
        page?: string;
        limit?: string;
    }): PaginatedResult<Menu>;
    search(q?: string, page?: string, limit?: string): PaginatedResult<Menu>;
    findOne(id: number): Menu;
    create(dto: CreateMenuDto): Menu;
    update(id: number, dto: UpdateMenuDto): Menu;
    remove(id: number): void;
}
