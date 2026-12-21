import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, type Menu as DatabaseMenu } from '../generated/prisma/client.js';
import { type PaginatedResult } from '../common/pagination.js';
import { createZodBadRequestException } from '../common/pipes/zod-validations.pipe.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { type Menu } from './menus.data.js';
import {
  CreateMenuSchema,
  type CreateMenuDto,
  type QueryMenusDto,
  type SearchMenusDto,
  type UpdateMenuDto,
} from './schemas/menu.schema.js';

@Injectable()
export class MenusService {
  constructor(private readonly prisma: PrismaService) {}

  findAll({ category, maxPrice, page, limit }: QueryMenusDto) {
    const where: Prisma.MenuWhereInput = {
      ...(category && { category }),
      ...(maxPrice !== undefined && { price: { lte: maxPrice } }),
    };
    return this.list(where, page, limit);
  }

  search({ q, page, limit }: SearchMenusDto) {
    return this.list({ OR: [{ name: { contains: q } }, { shop: { contains: q } }] }, page, limit);
  }

  async findOne(id: number): Promise<Menu> {
    const menu = await this.prisma.menu.findUnique({ where: { id } });
    if (!menu) throw new NotFoundException(`Menu #${id} not found`);
    return this.toResponse(menu);
  }

  async create(dto: CreateMenuDto): Promise<Menu> {
    try {
      return this.toResponse(await this.prisma.menu.create({ data: dto }));
    } catch (error) {
      throw this.toHttpError(error);
    }
  }

  async update(id: number, dto: UpdateMenuDto): Promise<Menu> {
    const existing = await this.findOne(id);
    const validation = CreateMenuSchema.safeParse({ ...existing, ...dto });
    if (!validation.success) throw createZodBadRequestException(validation.error);
    try {
      return this.toResponse(await this.prisma.menu.update({ where: { id }, data: dto }));
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.menu.delete({ where: { id } });
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  private async list(where: Prisma.MenuWhereInput, page: number, limit: number): Promise<PaginatedResult<Menu>> {
    return this.prisma.$transaction(async (tx) => {
      const total = await tx.menu.count({ where });
      const totalPages = Math.ceil(total / limit);
      const rows = page > totalPages ? [] : await tx.menu.findMany({
        where, skip: (page - 1) * limit, take: limit, orderBy: { id: 'asc' },
      });
      return { data: rows.map((menu) => this.toResponse(menu)), meta: { page, limit, total, totalPages } };
    });
  }

  private toResponse(menu: DatabaseMenu): Menu {
    return { ...menu, price: menu.price.toNumber() };
  }

  private toHttpError(error: unknown, id?: number): unknown {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2002') {
        return new ConflictException({
          statusCode: 409,
          message: 'ข้อมูลซ้ำกับที่มีอยู่แล้ว',
          errors: [{ field: 'sku', message: 'SKU นี้ถูกใช้ไปแล้ว' }],
        });
      }
      if (error.code === 'P2025' && id !== undefined) {
        return new NotFoundException(`Menu #${id} not found`);
      }
    }
    return error;
  }
}
