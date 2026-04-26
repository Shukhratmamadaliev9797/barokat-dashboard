export type BranchInventoryOverviewRow = {
  id: number;
  name: string;
  phoneNumber?: string | null;
  addressLine1?: string | null;
  city?: string | null;
  region?: string | null;
  status: 'active' | 'inactive';
  inventoryCount: number;
  totalOnHandQuantity: number;
};
