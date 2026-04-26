export type PolicyDecision = 'allow' | 'deny';

export type PolicyContext = {
  userId?: number;
  roleId?: number;
  role?: unknown;
  method?: string;
  path?: string;
};
