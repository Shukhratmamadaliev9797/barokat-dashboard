import { FindOptionsWhere, ObjectLiteral, Repository } from 'typeorm';
export interface PaginationQuery {
    page?: number;
    take?: number;
    search?: string;
    searchField?: keyof any;
    sortField?: string;
    sortOrder?: 'ASC' | 'DESC';
    createdFrom?: string;
    createdTo?: string;
}
export interface PaginationResult<T> {
    count: number;
    results: T[];
    totalPages: number;
    page: number;
    take: number;
}
export declare function paginateAndFilter<T extends ObjectLiteral>(repo: Repository<T>, query: PaginationQuery, baseWhere?: FindOptionsWhere<T>): Promise<PaginationResult<T>>;
