export type AssignedUserRow = {
  id: number | string;
  fullName: string | null;
  username: string | null;
};

export type ClientHardDeleteReference = {
  table: string;
  column: string;
  count: number;
};

export type ClientPositiveBalance = {
  currency: string;
  balance: number;
};

export function isPgErrorCode(error: unknown, code: string): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: string }).code === code
  );
}
