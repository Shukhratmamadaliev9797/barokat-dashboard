import type {
  AuthLoginRequest,
  AuthResponse,
  AuthTokens,
  User,
} from '@frontend-nx2/interfaces';
import { AUTH_PATH } from '../path.js';
import { baseApi } from '../base-api.js';

type AuthResponseRaw = {
  user: User;
  auth: { access_token: string; refresh_token: string };
};

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, AuthLoginRequest>({
      query: (body) => ({
        url: AUTH_PATH.LOGIN,
        method: 'POST',
        body,
      }),
      transformResponse: (response: AuthResponseRaw): AuthResponse => ({
        user: response.user,
        auth: {
          accessToken: response.auth.access_token,
          refreshToken: response.auth.refresh_token,
        },
      }),
    }),
    refresh: builder.mutation<AuthTokens, { refresh?: string } | void>({
      query: (body) => ({
        url: AUTH_PATH.REFRESH,
        method: 'POST',
        body: body && 'refresh' in body ? body : undefined,
      }),
      transformResponse: (response: AuthResponseRaw): AuthTokens => ({
        accessToken: response.auth.access_token,
        refreshToken: response.auth.refresh_token,
      }),
    }),
    logout: builder.mutation<{ message: string }, void>({
      query: () => ({
        url: AUTH_PATH.LOGOUT,
        method: 'POST',
      }),
    }),
    me: builder.query<User, void>({
      query: () => ({
        url: AUTH_PATH.ME,
        method: 'GET',
      }),
      transformResponse: (response: AuthResponseRaw): User => response.user,
    }),
  }),
});

export const {
  useLoginMutation,
  useRefreshMutation,
  useLogoutMutation,
  useMeQuery,
} = authApi;
