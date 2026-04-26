export type SortOrder = 'ASC' | 'DESC';

export type PaginationQuery = {
  page?: number;
  take?: number;
  searchField?: string;
  search?: string;
  sortField?: string;
  sortOrder?: SortOrder;
};

export type PaginationResult<T> = {
  data: T[];
  total: number;
  page: number;
  take: number;
};
