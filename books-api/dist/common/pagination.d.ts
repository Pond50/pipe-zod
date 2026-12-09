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
export declare function parsePagination(pageRaw?: string, limitRaw?: string): {
    page: number;
    limit: number;
};
export declare function paginate<T>(items: T[], pageRaw?: string, limitRaw?: string): PaginatedResult<T>;
