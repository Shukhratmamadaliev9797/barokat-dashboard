import type {
  PaginationQuery,
  PaginationResult,
  User,
} from '@frontend-nx2/interfaces';
import { USER_PATH } from '../path.js';
import { baseApi } from '../base-api.js';
import { buildPaginationQuery } from '../common/pagination.js';

export type UserListRequest = PaginationQuery;
export type UserListResponse = PaginationResult<User>;

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    list: builder.query<UserListResponse, UserListRequest | void>({
      query: (query) => ({
        url: `${USER_PATH.LIST}${buildPaginationQuery(query ?? {})}`,
        method: 'GET',
      }),
      providesTags: ['User'],
    }),
    detail: builder.query<User, number | string>({
      query: (id) => ({
        url: USER_PATH.DETAIL(id),
        method: 'GET',
      }),
      providesTags: ['User'],
    }),
  }),
});

export const {
  useListQuery: useUserListQuery,
  useDetailQuery: useUserDetailQuery,
} = userApi;
