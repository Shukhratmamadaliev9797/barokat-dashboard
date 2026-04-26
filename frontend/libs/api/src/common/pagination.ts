import type { PaginationQuery } from '@frontend-nx2/interfaces';

export function buildPaginationQuery(query: PaginationQuery = {}): string {
  const params = new URLSearchParams();

  if (query.page !== undefined) params.set('page', String(query.page));
  if (query.take !== undefined) params.set('take', String(query.take));
  if (query.searchField) params.set('searchField', query.searchField);
  if (query.search) params.set('search', query.search);
  if (query.sortField) params.set('sortField', query.sortField);
  if (query.sortOrder) params.set('sortOrder', query.sortOrder);

  const value = params.toString();
  return value.length > 0 ? `?${value}` : '';
}
