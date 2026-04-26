import type { User } from './user.js';

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type AuthLoginRequest = {
  username: string;
  password: string;
};

export type AuthResponse = {
  user: User;
  auth: AuthTokens;
};
