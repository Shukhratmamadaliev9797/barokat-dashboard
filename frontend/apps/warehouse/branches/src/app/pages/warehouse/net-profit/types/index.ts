export type NetProfitRow = {
  id: number;
  date: string;
  product: string;
  quantity: number;
  supplierPrice: number;
  salePrice: number;
  profit: number;
};

export type NetProfitApiRow = {
  id: number;
  saleDate: string;
  productName: string | null;
  customerName?: string | null;
  saleDocumentId: number;
  quantity: string;
  supplierUnitPrice: string;
  saleUnitPrice: string;
  profitAmount: string;
};
