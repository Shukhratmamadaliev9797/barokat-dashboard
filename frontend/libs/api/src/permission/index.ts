import type {
  PaginationQuery,
  PaginationResult,
  Permission,
} from '@frontend-nx2/interfaces';
import { PERMISSION_PATH } from '../path.js';
import { baseApi } from '../base-api.js';
import { buildPaginationQuery } from '../common/pagination.js';

export type PermissionListRequest = PaginationQuery;
export type PermissionListResponse = PaginationResult<Permission>;

export const permissionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    list: builder.query<PermissionListResponse, PermissionListRequest | void>({
      query: (query) => ({
        url: `${PERMISSION_PATH.LIST}${buildPaginationQuery(query ?? {})}`,
        method: 'GET',
      }),
      providesTags: ['Permission'],
    }),
    detail: builder.query<Permission, number | string>({
      query: (id) => ({
        url: PERMISSION_PATH.DETAIL(id),
        method: 'GET',
      }),
      providesTags: ['Permission'],
    }),
  }),
});

export const {
  useListQuery: usePermissionListQuery,
  useDetailQuery: usePermissionDetailQuery,
} = permissionApi;
