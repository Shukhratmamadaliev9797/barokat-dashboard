import type { StockLotResponseDto } from '../dto/stock-lot-response.dto';
import type { StockLot } from '../entities/stock-lot.entity';

export function toStockLotResponse(item: StockLot): StockLotResponseDto {
  return {
    id: item.id,
    bookVariantId: item.bookVariantId,
    quantity: item.quantity,
    costPrice: item.costPrice,
    wholesalePrice: item.wholesalePrice,
    salePrice: item.salePrice,
    retailPrice: item.retailPrice,
    lotNumber: item.lotNumber ?? null,
    receivedAt: item.receivedAt,
    supplierId: item.supplierId ?? null,
    purchaseReceiptId: item.purchaseReceiptId ?? null,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}
