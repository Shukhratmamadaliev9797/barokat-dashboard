export type BranchItem = {
  id: number;
  name: string;
  code: string;
  status: 'active' | 'inactive';
  phoneNumber?: string | null;
  addressLine1?: string | null;
  city?: string | null;
  region?: string | null;
};
