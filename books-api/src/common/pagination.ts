import { BadRequestException } from '@nestjs/common';

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResult<T> {
  data: T[];
  meta: PaginationMeta;
}

/** Parse and validate `page` (default 1) and `limit` (default 10, max 50) query params. */
export function parsePagination(pageRaw?: string, limitRaw?: string): { page: number; limit: number } {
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

/** Slice an array according to `page` and `limit` and build `{ data, meta }`. */
export function paginate<T>(items: T[], pageRaw?: string, limitRaw?: string): PaginatedResult<T> {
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
