import { BadRequestException } from '@nestjs/common';
export function parsePagination(pageRaw, limitRaw) {
    const page = pageRaw === undefined || pageRaw === '' ? 1 : Number(pageRaw);
    if (!Number.isInteger(page) || page < 1) {
        throw new BadRequestException('page must be an integer greater than or equal to 1');
    }
    const rawLimit = limitRaw === undefined || limitRaw === '' ? 10 : Number(limitRaw);
    if (!Number.isInteger(rawLimit) || rawLimit < 1) {
        throw new BadRequestException('limit must be an integer greater than or equal to 1');
    }
    const limit = Math.min(rawLimit, 50);
    return { page, limit };
}
export function paginate(items, pageRaw, limitRaw) {
    const { page, limit } = parsePagination(pageRaw, limitRaw);
    const total = items.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const data = items.slice(start, start + limit);
    return {
        data,
        meta: {
            page,
            limit,
            total,
            totalPages,
        },
    };
}
//# sourceMappingURL=pagination.js.map