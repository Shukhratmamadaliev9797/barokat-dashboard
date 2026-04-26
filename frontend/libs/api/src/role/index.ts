import type {
  PaginationQuery,
  PaginationResult,
  Role,
} from '@frontend-nx2/interfaces';
import { ROLE_PATH } from '../path.js';
import { baseApi } from '../base-api.js';
import { buildPaginationQuery } from '../common/pagination.js';

export type RoleListRequest = PaginationQuery;
export type RoleListResponse = PaginationResult<Role>;

export const roleApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    list: builder.query<RoleListResponse, RoleListRequest | void>({
      query: (query) => ({
        url: `${ROLE_PATH.LIST}${buildPaginationQuery(query ?? {})}`,
        method: 'GET',
      }),
      providesTags: ['Role'],
    }),
    detail: builder.query<Role, number | string>({
      query: (id) => ({
        url: ROLE_PATH.DETAIL(id),
        method: 'GET',
      }),
      providesTags: ['Role'],
    }),
  }),
});

export const {
  useListQuery: useRoleListQuery,
  useDetailQuery: useRoleDetailQuery,
} = roleApi;
