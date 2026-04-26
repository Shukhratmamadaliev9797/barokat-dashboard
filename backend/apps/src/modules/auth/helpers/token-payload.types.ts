/**
 * Shared JWT access token payload.
 * Non-Node services (Python/Java/etc.) must emit and verify the same fields.
 */
export interface AccessPayload {
  sub: number;
  username: string;
  iat?: number;
  exp?: number;
}

/**
 * Shared JWT refresh token payload.
 * Keep this structure language-agnostic so every backend can validate tokens.
 */
export interface RefreshPayload {
  sub: number;
  username: string;
  iat?: number;
  exp?: number;
}
