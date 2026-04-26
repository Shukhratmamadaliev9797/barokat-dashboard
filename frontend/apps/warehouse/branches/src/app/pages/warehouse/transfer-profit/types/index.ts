export type TransferProfitRow = {
  id: string;
  requestId: number;
  branchId: number;
  transferDate: string;
  productName: string;
  quantity: number;
  warehouseUnitCost: number;
  branchUnitPrice: number;
  totalProfit: number;
};

export type TransferProfitApiRow = {
  id: number;
  transferDate: string;
  requestId: number;
  branchId: number;
  bookVariantId: number;
  productName: string | null;
  quantity: string;
  warehouseUnitCost: string;
  branchUnitSalePrice: string;
  transferProfit: string;
};
