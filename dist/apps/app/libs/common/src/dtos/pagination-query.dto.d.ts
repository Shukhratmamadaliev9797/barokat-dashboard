export declare class PaginationQueryDto {
    page?: number;
    take?: number;
    search?: string;
    searchField?: string;
    sortField?: string;
    sortOrder?: 'ASC' | 'DESC';
    createdFrom?: string;
    createdTo?: string;
}
