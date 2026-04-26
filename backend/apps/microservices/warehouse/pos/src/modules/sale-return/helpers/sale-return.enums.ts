export const SALE_RETURN_MODES = ['linked', 'unlinked_supervised'] as const;
export const SALE_RETURN_STATUSES = ['draft', 'confirmed', 'cancelled'] as const;
export const SALE_RETURN_RESTOCK_MODES = ['to_stock', 'writeoff'] as const;

export type SaleReturnMode = (typeof SALE_RETURN_MODES)[number];
export type SaleReturnStatus = (typeof SALE_RETURN_STATUSES)[number];
export type SaleReturnRestockMode = (typeof SALE_RETURN_RESTOCK_MODES)[number];
