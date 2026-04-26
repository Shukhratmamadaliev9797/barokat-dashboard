import type { SupplierResponseDto } from '../dto/supplier-response.dto';
import type { Supplier } from '../entities/supplier.entity';

type SupplierWithBalances = Supplier & {
  balanceUzs?: number;
  balanceUsd?: number;
  balanceCard?: number;
};

export function toSupplierResponse(supplier: Supplier): SupplierResponseDto {
  const item = supplier as SupplierWithBalances;
  return {
    id: item.id,
    name: item.name,
    telephone: item.telephone ?? null,
    telephone2: item.telephone2 ?? null,
    address: item.address ?? null,
    term: item.term ?? null,
    balances: {
      uzs: item.balanceUzs ?? 0,
      usd: item.balanceUsd ?? 0,
      card: item.balanceCard ?? 0,
    },
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}
